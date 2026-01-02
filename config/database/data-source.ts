import { DataSource, DataSourceOptions } from 'typeorm';
import * as dotnev from 'dotenv';

dotnev.config();

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  database: process.env.DB_NAME!,
  entities: ['dist/**/*.entity.js'],
  migrations: ['dist/config/database/migrations/*.js'],
  username: 'postgres',
  host: 'localhost',
  port: 5432,
  password: 'walidaguib',
  synchronize: true,
};

const dataSource = new DataSource(dataSourceOptions);
export default dataSource;
