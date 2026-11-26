import fs from 'fs';
import yaml from 'yaml'
import swaggerUi from 'swagger-ui-express'

export const file = fs.readFileSync('./openapi.yaml', 'utf-8')
export const swaggerDoc = yaml.parse(file)

export { swaggerUi }