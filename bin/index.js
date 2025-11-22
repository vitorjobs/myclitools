#!/usr/bin/env node
import inquirer from "inquirer";
import { initStructure } from "../src/commands/init.js";
import { makeModule } from "../src/commands/make-module.js";
import { makeFilesInExistingModule } from "../src/commands/make-files-existing.js";


const run = async () => {
  const { cmd } = await inquirer.prompt([
    {
      type: "list",
      name: "cmd",
      message: "O que deseja fazer?",
      choices: [
        { name: "Criar estrutura inicial do projeto", value: "init" },
        { name: "Criar novo módulo (pastas + arquivos)", value: "module" },
        { name: "Criar arquivos dentro de módulo existente", value: "existing" }

      ]
    }
  ]);

  if (cmd === "init") {
    await initStructure();
  } else if (cmd === "module") {
    await makeModule();
  } else if (cmd === "existing") {
    await makeFilesInExistingModule();
  }
};

run();
