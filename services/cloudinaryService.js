// Conta e preset do Cloudinary: vêm do arquivo .env (veja .env.example), não ficam no código.
const CLOUD_NAME = process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

export const uploadImagemParaCloudinary = async (imagemUri) => {
  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    throw new Error('Cloudinary não configurado: crie o arquivo .env a partir do .env.example.');
  }

  const data = new FormData();

  data.append('file', {
    uri: imagemUri,
    type: 'image/jpeg',
    name: 'upload.jpg',
  });
  
  data.append('upload_preset', UPLOAD_PRESET);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: 'POST',
    body: data,
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'multipart/form-data',
    }
  });

  const json = await res.json();

  if (!res.ok) {
    throw new Error(json.error?.message || 'Erro no upload da imagem');
  }

  return json.secure_url;
};
