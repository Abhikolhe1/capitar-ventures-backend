type UploadFile = { mime?: string; [key: string]: unknown };
type UploadPlugin = {
  services: {
    'image-manipulation': {
      optimize: (file: UploadFile) => Promise<UploadFile>;
    };
  };
};

// Strapi's size optimisation calls sharp.png({ quality: 80 }), which changes
// PNG pixels through palette quantisation. Keep original PNG artwork lossless;
// thumbnails/responsive formats and optimisation of other formats still work.
export default (plugin: UploadPlugin) => {
  const service = plugin.services['image-manipulation'];
  const optimize = service.optimize;
  service.optimize = async (file) => file.mime === 'image/png' ? file : optimize(file);
  return plugin;
};
