import ImageKit from '@imagekit/nodejs';

const imagekit=new ImageKit({
    privateKey:process.env.imageKit_key
})
export default imagekit;