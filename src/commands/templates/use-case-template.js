// export function generateUseCaseContent(fileName) {
//   const camel = toCamelCase(fileName);
//   const pascal = capitalize(camel);

//   return `
// interface ${pascal}UseCaseRequest {

// }

// interface ${pascal}UseCaseResponse {

// }

// export class ${pascal}UseCase {
//   constructor(private ${camel}Repository: ${pascal}Repository) {}

//   async execute({}: ${pascal}UseCaseRequest): Promise<${pascal}UseCaseResponse> {
//     return {
//       null,
//     };
//   }
// }
// `;
// }

// function toCamelCase(str) {
//   return str
//     .replace(/[-_](.)/g, (_, g1) => g1.toUpperCase())
//     .replace(/^(.)/, m => m.toLowerCase());
// }

// function capitalize(str) {
//   return str.charAt(0).toUpperCase() + str.slice(1);
// }


// src/templates/useCaseTemplate.js

export function generateUseCaseContent(rawName) {
  const camel = rawName.charAt(0).toLowerCase() + rawName.slice(1);
  const pascal = rawName.charAt(0).toUpperCase() + rawName.slice(1);

  return `
interface ${camel}UseCaseRequest {

}

interface ${camel}UseCaseResponse {

}

export class ${pascal}UseCase {
  constructor(private ${camel}Repository: ${pascal}Repository) {}

  async execute({}: ${camel}UseCaseRequest): Promise<${camel}UseCaseResponse> {
    return {
      null,
    }
  }
}
  `.trim();
}
