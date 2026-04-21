import fs from 'fs';
import path from 'path';
import https from 'https';

// 成语图片数据
const imageIdioms = [
  {
    id: '1',
    idiom: '一举两得',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20idiom%20%22one%20action%2C%20two%20gains%22%20illustration%2C%20traditional%20Chinese%20painting%20style%2C%20showing%20a%20person%20catching%20two%20birds%20with%20one%20stone%2C%20clear%20visual%20representation%20of%20the%20idiom&image_size=landscape_4_3',
    fileName: 'yijuliangde.png'
  },
  {
    id: '2',
    idiom: '三心二意',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20idiom%20%22three%20hearts%2C%20two%20minds%22%20illustration%2C%20traditional%20Chinese%20painting%20style%2C%20showing%20a%20person%20looking%20at%20two%20different%20things%20at%20the%20same%20time%2C%20clearly%20showing%20indecision&image_size=landscape_4_3',
    fileName: 'sanxiner yi.png'
  },
  {
    id: '3',
    idiom: '四通八达',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20idiom%20%22four%20directions%2C%20eight%20paths%22%20illustration%2C%20traditional%20Chinese%20painting%20style%2C%20showing%20a%20busy%20crossroads%20with%20roads%20going%20in%20all%20directions%2C%20clearly%20showing%20connectivity&image_size=landscape_4_3',
    fileName: 'sitongbada.png'
  },
  {
    id: '4',
    idiom: '五光十色',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20idiom%20%22five%20lights%2C%20ten%20colors%22%20illustration%2C%20traditional%20Chinese%20painting%20style%2C%20showing%20a%20colorful%20scene%20with%20many%20different%20colors%20and%20lights%2C%20vibrant%20and%20lively&image_size=landscape_4_3',
    fileName: 'wuguanshise.png'
  },
  {
    id: '5',
    idiom: '六神无主',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20idiom%20%22six%20spirits%2C%20no%20master%22%20illustration%2C%20traditional%20Chinese%20painting%20style%2C%20showing%20a%20person%20in%20panic%20and%20confusion%2C%20clearly%20showing%20loss%20of%20composure&image_size=landscape_4_3',
    fileName: 'liushenwuzhu.png'
  }
];

// 下载目录
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const downloadDir = path.join(__dirname, 'src', 'assets', 'idiom-images');

// 确保目录存在
if (!fs.existsSync(downloadDir)) {
  fs.mkdirSync(downloadDir, { recursive: true });
  console.log(`Created directory: ${downloadDir}`);
}

// 下载图片的函数
function downloadImage(url, filePath) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      // 处理重定向
      if (response.statusCode === 301 || response.statusCode === 302) {
        const redirectUrl = response.headers.location;
        if (redirectUrl) {
          console.log(`Redirecting to: ${redirectUrl}`);
          downloadImage(redirectUrl, filePath).then(resolve).catch(reject);
        } else {
          reject(new Error('No redirect URL found'));
        }
        return;
      }
      
      if (response.statusCode === 200) {
        const fileStream = fs.createWriteStream(filePath);
        response.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close();
          console.log(`Downloaded: ${filePath}`);
          resolve();
        });
      } else {
        reject(new Error(`Failed to download image: ${response.statusCode}`));
      }
    }).on('error', (error) => {
      reject(error);
    });
  });
}

// 批量下载所有图片
async function downloadAllImages() {
  console.log('Starting to download images...');
  
  for (const idiom of imageIdioms) {
    const filePath = path.join(downloadDir, idiom.fileName);
    try {
      await downloadImage(idiom.imageUrl, filePath);
    } catch (error) {
      console.error(`Error downloading ${idiom.idiom}:`, error.message);
    }
  }
  
  console.log('All downloads completed!');
}

// 执行下载
downloadAllImages();
