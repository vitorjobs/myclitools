import inquirer from "inquirer";
import fs from "fs";
import path from "path";
import { generateUseCaseContent } from "./templates/use-case-template.js";


export async function makeModule() {
  const { moduleName } = await inquirer.prompt([
    {
      type: "input",
      name: "moduleName",
      message: "Nome do novo diretório (módulo):"
    }
  ]);

  const { fileName } = await inquirer.prompt([
    {
      type: "input",
      name: "fileName",
      message: "Nome base dos arquivos:"
    }
  ]);

  const base = process.cwd();

  // Pastas necessárias
  const paths = [
    `src/http/${moduleName}`,
    `src/http/${moduleName}/test`,
    `src/use-cases/${moduleName}`,
    `src/use-cases/${moduleName}/test`
  ];

  // Criar diretórios
  paths.forEach(dir => {
    const fullPath = path.join(base, dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true, mode: 0o755 });
      console.log("Criado:", fullPath);
    }
  });

  // Arquivos a serem criados
  const files = {
    [`src/http/${moduleName}/test/${fileName}.spec.ts`]: `describe('${fileName}', () => {});`,
    [`src/http/${moduleName}/${fileName}.controller.ts`]: `export class ${capitalize(fileName)}Controller {}`,
    [`src/use-cases/${moduleName}/test/${fileName}.spec.ts`]: `describe('${fileName} use-case', () => {});`,
    // [`src/use-cases/${moduleName}/${fileName}.ts`]: `export class ${capitalize(fileName)} {}`,
    [`src/use-cases/${moduleName}/${fileName}.ts`]: generateUseCaseContent(fileName),
  };

  // Criar arquivos
  for (const [filePath, content] of Object.entries(files)) {
    const fullPath = path.join(base, filePath);
    fs.writeFileSync(fullPath, content, { mode: 0o644 });
    console.log("Arquivo criado:", fullPath);
  }

  console.log("\nMódulo criado com sucesso!");
}

// Helper
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}


// src/commands/make-module.js
// import fs from "fs";
// import inquirer from "inquirer";
// import path from "path";
// import { generateUseCaseContent } from "./templates/use-case-template.js";

// export async function makeModule() {
//   const { moduleName, fileName } = await inquirer.prompt([
//     {
//       type: "input",
//       name: "moduleName",
//       message: "Nome do novo diretório (módulo):"
//     },
//     {
//       type: "input",
//       name: "fileName",
//       message: "Nome base dos arquivos:"
//     }
//   ]);

//   const paths = {
//     [`src/http/${moduleName}/test/${fileName}.spec.ts`]: "",
//     [`src/http/${moduleName}/${fileName}.controller.ts`]: "",
//     [`src/use-cases/${moduleName}/test/${fileName}.spec.ts`]: "",
//     [`src/use-cases/${moduleName}/${fileName}.ts`]: generateUseCaseContent(fileName),
//   };

//   for (const filePath of Object.keys(paths)) {
//     const fullPath = path.resolve(process.cwd(), filePath);
//     fs.mkdirSync(path.dirname(fullPath), { recursive: true });
//     fs.writeFileSync(fullPath, paths[filePath] || "", "utf-8");
//   }

//   console.log("Módulo criado com sucesso!");
// }
