import fs from 'fs';
import mongoose from 'mongoose';
import 'dotenv/config';
import Tour from '../../models/tourModel.js';

if (!process.env.MONGO_URI) {
  throw new Error('MONGO_URI is missing. Add it to the .env file.');
}

await mongoose.connect(process.env.MONGO_URI);

const tours = JSON.parse(
  fs.readFileSync(new URL('./tours.json', import.meta.url), 'utf-8')
);

const importData = async () => {
  try {
    await Tour.create(tours);
    console.log(`${tours.length} tours successfully imported.`);
  } catch (error) {
    console.error('Data import failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

const deleteData = async () => {
  try {
    await Tour.deleteMany();
    console.log('All tours successfully deleted.');
  } catch (error) {
    console.error('Data deletion failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

if (process.argv.includes('--import')) {
  await importData();
} else if (process.argv.includes('--delete')) {
  await deleteData();
} else {
  console.log('Use --import or --delete.');
  await mongoose.disconnect();
}
