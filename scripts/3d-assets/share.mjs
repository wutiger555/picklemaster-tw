import sharp from 'sharp';

/** 寫進每個檔案的出處和授權，之後檔案傳到哪裡都看得到 */
export const credit = (sources, extras = {}) => ({
  copyright: `© 2026 Picklemaster TW「匹克球硬邦幫 Pickle Gang」。CC BY 4.0。${sources}`,
  extras: {
    title: '匹克球硬邦幫 Pickle Gang',
    author: 'Picklemaster TW',
    license: 'CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)',
    source: 'https://picklemastertw.com/court-tour/',
    ...extras,
  },
});

/** 下載版的貼圖用每個軟體都讀得到的格式：有透明的用 PNG，其餘用 JPG */
export const plain = async (doc) => {
  await Promise.all(doc.getRoot().listTextures().map(async (t) => {
    const img = sharp(t.getImage());
    const clear = !(await img.stats()).isOpaque;
    const data = clear ? await img.png({ compressionLevel: 9 }).toBuffer() : await img.jpeg({ quality: 90, chromaSubsampling: '4:4:4' }).toBuffer();
    // 原本就是 PNG／JPG、又比較小的，留原檔
    if (['image/png', 'image/jpeg'].includes(t.getMimeType()) && t.getImage().byteLength <= data.byteLength) return;
    t.setImage(data).setMimeType(clear ? 'image/png' : 'image/jpeg').setURI('');
  }));
};
