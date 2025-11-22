import inquirer from "inquirer";
import fs from "fs";
import path from "path";
import { generateUseCaseContent } from "./templates/use-case-template.js";

export async function makeFilesInExistingModule() {
  const base = process.cwd();

  const httpDir = path.join(base, "src/http");

  if (!fs.existsSync(httpDir)) {
    console.log("A pasta src/http não existe. Execute 'meucli init' primeiro.");
    return;
  }

  // Lista módulos existentes
  const existingModules = fs.readdirSync(httpDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dir => dir.name);

  if (existingModules.length === 0) {
    console.log("Nenhum módulo encontrado em src/http.");
    return;
  }

  // Pergunta o módulo
  const { moduleName } = await inquirer.prompt([
    {
      type: "list",
      name: "moduleName",
      message: "Escolha o módulo existente:",
      choices: existingModules
    }
  ]);

  // Pergunta o nome-base do arquivo
  const { fileName } = await inquirer.prompt([
    {
      type: "input",
      name: "fileName",
      message: "Nome base dos arquivos:"
    }
  ]);

  // Cria pastas test caso não existam
  const dirsToEnsure = [
    `src/http/${moduleName}/test`,
    `src/use-cases/${moduleName}/test`
  ];

  dirsToEnsure.forEach(dir => {
    const fullPath = path.join(base, dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true, mode: 0o755 });
      console.log("Criado:", fullPath);
    }
  });

  // Criar arquivos
  const files = {
    [`src/http/${moduleName}/test/${fileName}.spec.ts`]:
      `describe('${fileName}', () => {});`,

    [`src/http/${moduleName}/${fileName}.controller.ts`]:
      `export class ${capitalize(toCamelCase(fileName))}Controller {}`,

    [`src/use-cases/${moduleName}/test/${fileName}.spec.ts`]:
      `describe('${fileName} use-case', () => {});`,

    [`src/use-cases/${moduleName}/${fileName}.ts`]:
      generateUseCaseContent(fileName),
  };

  for (const [filePath, content] of Object.entries(files)) {
    const fullPath = path.join(base, filePath);
    fs.writeFileSync(fullPath, content, { mode: 0o644 });
    console.log("Arquivo criado:", fullPath);
  }

  console.log("\nArquivos gerados com sucesso!");
}

function toCamelCase(str) {
  return str
    .replace(/[-_](.)/g, (_, g1) => g1.toUpperCase())
    .replace(/^(.)/, m => m.toLowerCase());
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
