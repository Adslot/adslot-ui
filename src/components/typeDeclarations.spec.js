import _ from 'lodash';
import fs from 'fs';
import path from 'path';
import ts from 'typescript';

const declaredComponents = _.filter(fs.readdirSync(__dirname), (name) =>
  fs.existsSync(path.join(__dirname, name, 'index.d.ts'))
);

const getRequiredness = (isRequired) => (isRequired ? 'required' : 'optional');

const getPropTypes = (name) => {
  const fileName = path.join(__dirname, name, 'index.jsx');
  const sourceFile = ts.createSourceFile(fileName, fs.readFileSync(fileName, 'utf8'), ts.ScriptTarget.Latest);
  const { expression } = _.find(
    sourceFile.statements,
    (statement) =>
      ts.isExpressionStatement(statement) &&
      ts.isBinaryExpression(statement.expression) &&
      ts.isPropertyAccessExpression(statement.expression.left) &&
      statement.expression.left.name.text === 'propTypes'
  );

  return _.fromPairs(
    _.map(expression.right.properties, ({ name: key, initializer }) => [
      key.text,
      getRequiredness(ts.isPropertyAccessExpression(initializer) && initializer.name.text === 'isRequired'),
    ])
  );
};

const getDeclaredProps = (name) => {
  const configPath = ts.findConfigFile(__dirname, ts.sys.fileExists);
  const { config } = ts.readConfigFile(configPath, ts.sys.readFile);
  const { options } = ts.parseJsonConfigFileContent(config, ts.sys, path.dirname(configPath));
  const fileName = path.join(__dirname, name, 'index.d.ts');
  const program = ts.createProgram([fileName], options);
  const checker = program.getTypeChecker();
  const sourceFile = program.getSourceFile(fileName);
  const exported = checker.getExportsOfModule(checker.getSymbolAtLocation(sourceFile));
  const component = checker.getAliasedSymbol(_.find(exported, { escapedName: 'default' }));
  const [signature] = checker.getTypeOfSymbol(component).getCallSignatures();
  const props = checker.getPropertiesOfType(checker.getTypeOfSymbol(signature.getParameters()[0]));

  return {
    requiredness: _.fromPairs(
      _.map(props, (prop) => [prop.name, getRequiredness(!(prop.flags & ts.SymbolFlags.Optional))])
    ),
    ownProps: _.map(
      _.filter(props, (prop) => _.some(prop.declarations, (declaration) => declaration.getSourceFile() === sourceFile)),
      'name'
    ),
  };
};

describe('component type declarations', () => {
  it.each(declaredComponents)('%s/index.d.ts declares the props in its propTypes', (name) => {
    const propTypes = getPropTypes(name);
    const { requiredness, ownProps } = getDeclaredProps(name);

    expect(_.pick(requiredness, _.keys(propTypes))).toEqual(propTypes);
    expect(_.difference(ownProps, _.keys(propTypes))).toEqual([]);
  });
});
