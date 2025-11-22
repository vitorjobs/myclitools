import fs from "fs";
import path from "path";

export async function initStructure() {
  const base = process.cwd();

  const dirs = [
    "src",
    "src/http",
    "src/use-cases"
  ];

  dirs.forEach(dir => {
    const fullPath = path.join(base, dir);

    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true, mode: 0o755 });
      console.log("Criado:", fullPath);
    }
  });

  console.log("\nEstrutura inicial criada com sucesso!");
}
