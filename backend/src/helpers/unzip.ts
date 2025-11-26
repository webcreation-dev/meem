import * as fs from 'fs';
import * as path from 'path';
import * as JSZip from 'jszip';
import axios from 'axios';

const filedir = path.join(__dirname, '../../files');

export const unZipFromUri = async function (zipUri): Promise<string[]> | null {
  try {
    if (!zipUri) {
      console.error('No URI provided');
      return null;
    }

    if (typeof zipUri === 'object') {
      console.error('URI is not a string');
      return null;
    }

    if (!zipUri.startsWith('http')) {
      console.error('Invalid URI provided');
      return null;
    }

    const filename = path.join(
      filedir,
      `tmp_downloaded_file_${Math.floor(Math.random() * 10000)}.zip`,
    );

    try {
      console.log('Downloading file from URI:', zipUri);
      await downloadFile(zipUri, filename);

      // Read the zip file into a Buffer (Node.js example)
      const files: string[] = await new Promise((resolve, reject) => {
        fs.readFile(filename, async (err, data) => {
          if (err) {
            console.error('Error reading zip file:');
            return;
          }

          try {
            const files = await unzipAndSaveToFile(data);
            resolve(files);
          } catch (error) {
            console.error('Error unzipping and save to' + filedir, error);
            resolve(null);
          }
        });
      });
      await deleteFile(filename);
      return files;
    } catch (error) {
      console.error('Error downloading or deleting file:', error);
      return [];
    }
  } catch (error) {
    console.log('Error in unzip', error);
    return null;
  }
};

// Function to handle unzipping and base64 conversion
async function unzipAndSaveToFile(zipFile) {
  const zip = new JSZip();
  const loadedZip = await zip.loadAsync(zipFile);
  const filesname = [];
  await Promise.all(
    Object.keys(loadedZip.files).map(async (filename) => {
      const file = loadedZip.files[filename];
      const content = await file.async('nodebuffer');
      const name = `${filename.split('.').at(0)}-${Math.floor(
        Math.random() * 10000,
      )}.${filename.split('.').at(1) || 'txt'}`;
      const custom = `${filedir}/${name}`;
      fs.writeFileSync(custom, content);
      filesname.push(`${process.env.BASE_URL}/file/${name}`);
    }),
  );
  return filesname;
}

async function downloadFile(uri, filename) {
  try {
    const response: any = await axios(uri, { responseType: 'stream' });

    if (!response.data) {
      console.error('Failed to download file', response, uri, filename);
      throw new Error('Failed to download file');
    }

    const fileStream = fs.createWriteStream(filename);

    await new Promise((resolve, reject) => {
      response.data.pipe(fileStream);
      response.data.on('error', (err) => {
        reject(err);
      });
      fileStream.on('finish', function () {
        resolve('finish');
      });
    });
  } catch (error) {
    console.error('Error downloading or deleting file:', error);
  }
}

// Function to delete a file
async function deleteFile(filepath) {
  try {
    await fs.promises.unlink(filepath);
    console.log(`Deleted ${filepath}`);
  } catch (error) {
    console.error(`Error deleting ${filepath}:`);
  }
}
