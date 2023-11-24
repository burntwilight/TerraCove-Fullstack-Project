import fs from 'fs'
import path from 'path'

const getProductImages = () => {
    const dirRelativeToPublicFolder = 'images/models'

    const dir = path.resolve('./public', dirRelativeToPublicFolder);

    const filePaths = fs.readdirSync(dir);
    const fileNames = filePaths.map(fileName => path.parse(fileName).name);

    const images = filePaths.map(name => path.join('/', dirRelativeToPublicFolder, name).replace(/\\/g, '/'));
    
    const result = images.map((imageUrl, index) => ({
        imageUrl,
        productName: fileNames[index]
    }));

    return result
}

export default getProductImages