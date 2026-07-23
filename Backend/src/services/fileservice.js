const ImageKit = require('@imagekit/nodejs');
const { toFile } = require('@imagekit/nodejs');

const Client = new ImageKit({
    privateKey: process.env.IMAGEKIT_STRING
});

async function uploadfile(buffer) {
    const response = await Client.files.upload({  
        file: await toFile(buffer, 'image.jpg'),   
        fileName: "image.jpg"
    })
    return response;
}

module.exports = uploadfile;



