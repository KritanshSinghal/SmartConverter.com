export interface ToolDefinition {
  slug: string
  name: string
  title: string
  description: string
  h1: string
  categorySlug: string
  inputFormat: string
  outputFormat: string
  howToSteps: { text: string }[]
  faqs: { q: string; a: string }[]
  relatedSlugs: string[]
}

export interface CategoryDefinition {
  slug: string
  name: string
  title: string
  description: string
  h1: string
  tabHash: string
  toolSlugs: string[]
}

export const categories: CategoryDefinition[] = [
  {
    slug: "image",
    name: "Image Converter",
    title: "Free Online Image Converter — Convert PNG, JPG, WebP, AVIF & More",
    description:
      "Convert images between PNG, JPG, WebP, AVIF, SVG, HEIC, BMP, TIFF, and ICO formats instantly in your browser. No uploads, no limits.",
    h1: "Free Online Image Converter",
    tabHash: "image",
    toolSlugs: [
      "png-to-webp",
      "webp-to-png",
      "jpg-to-png",
      "png-to-jpg",
      "jpg-to-webp",
      "webp-to-jpg",
      "gif-to-webp",
      "webp-to-gif",
      "bmp-to-png",
      "tiff-to-jpg",
      "svg-to-png",
      "png-to-ico",
      "heic-to-jpg",
      "heic-to-png",
      "avif-to-png",
      "png-to-avif",
      "jpg-to-avif",
      "image-to-webp",
      "image-to-png",
    ],
  },
  {
    slug: "audio",
    name: "Audio Converter",
    title: "Free Online Audio Converter — Convert MP3, WAV, OGG, FLAC & More",
    description:
      "Convert audio files between MP3, WAV, OGG, FLAC, M4A, WMA, and AAC formats directly in your browser. 100% private, no server uploads.",
    h1: "Free Online Audio Converter",
    tabHash: "audio",
    toolSlugs: [
      "mp3-to-wav",
      "wav-to-mp3",
      "mp3-to-ogg",
      "ogg-to-mp3",
      "mp3-to-flac",
      "flac-to-mp3",
      "m4a-to-mp3",
      "wma-to-mp3",
      "aac-to-mp3",
      "audio-to-mp3",
    ],
  },
  {
    slug: "video",
    name: "Video Converter",
    title: "Free Online Video Converter — Convert MP4, GIF, WebM & More",
    description:
      "Convert videos and animations between MP4, GIF, WebM, MOV, AVI, and MKV formats. Extract audio from video too. All client-side.",
    h1: "Free Online Video Converter",
    tabHash: "video",
    toolSlugs: [
      "mp4-to-gif",
      "gif-to-mp4",
      "mov-to-mp4",
      "avi-to-mp4",
      "mkv-to-mp4",
      "webm-to-mp4",
      "mp4-to-webm",
      "video-to-gif",
      "video-to-mp3",
    ],
  },
  {
    slug: "pdf",
    name: "PDF Converter",
    title: "Free Online PDF Converter — Convert JPG, PNG to PDF & PDF to Images",
    description:
      "Convert images and documents to PDF, or extract images from PDF files. No file size limits, no uploads, completely private.",
    h1: "Free Online PDF Converter",
    tabHash: "pdf",
    toolSlugs: [
      "jpg-to-pdf",
      "png-to-pdf",
      "images-to-pdf",
      "photo-to-pdf",
      "pdf-to-jpg",
      "pdf-to-png",
    ],
  },
  {
    slug: "currency",
    name: "Currency Converter",
    title: "Free Online Currency Converter — Convert USD, EUR, GBP, INR & 100+ Currencies",
    description:
      "Convert between 100+ world currencies with live exchange rates. View historical trends with interactive charts. Free and instant.",
    h1: "Free Online Currency Converter",
    tabHash: "currency",
    toolSlugs: ["usd-to-eur", "eur-to-usd", "usd-to-gbp", "usd-to-inr"],
  },
]

const toolData: ToolDefinition[] = [
  // ── IMAGE TOOLS ──
  {
    slug: "png-to-webp",
    categorySlug: "image",
    name: "PNG to WebP Converter",
    title: "Convert PNG to WebP Online Free — Smart Converter",
    description:
      "Convert your PNG images to WebP format instantly in your browser. Reduce file size by up to 60% without noticeable quality loss. 100% private, no uploads.",
    h1: "Convert PNG to WebP Online",
    inputFormat: "PNG",
    outputFormat: "WebP",
    howToSteps: [
      { text: "Open the Image Converter tab in the workspace below." },
      { text: "Drag and drop your PNG file into the upload area, or click to browse." },
      { text: "Select WebP as the output format. Adjust the quality slider if needed." },
      { text: "Click Convert and download your optimized WebP image instantly." },
    ],
    faqs: [
      { q: "Is PNG to WebP conversion free?", a: "Yes, completely free. No hidden charges, no sign-ups, and no file limits." },
      { q: "Does this work on my phone?", a: "Yes. The converter works in any modern browser on desktop, tablet, or mobile." },
      { q: "Are my images uploaded to a server?", a: "No. All processing happens in your browser using WebAssembly. Your files never leave your device." },
      { q: "Will I lose quality converting PNG to WebP?", a: "WebP supports both lossy and lossless compression. At quality 80+, the difference is imperceptible while file size drops significantly." },
    ],
    relatedSlugs: ["webp-to-png", "jpg-to-webp", "png-to-jpg"],
  },
  {
    slug: "webp-to-png",
    categorySlug: "image",
    name: "WebP to PNG Converter",
    title: "Convert WebP to PNG Online Free — Smart Converter",
    description:
      "Convert WebP images back to PNG format instantly in your browser. Perfect for when you need a universally compatible PNG from a WebP source. Private and free.",
    h1: "Convert WebP to PNG Online",
    inputFormat: "WebP",
    outputFormat: "PNG",
    howToSteps: [
      { text: "Open the Image Converter tab in the workspace below." },
      { text: "Upload your WebP file by dragging it into the dropzone or clicking to browse." },
      { text: "Choose PNG as the output format." },
      { text: "Hit Convert and download your PNG file instantly." },
    ],
    faqs: [
      { q: "Why would I convert WebP to PNG?", a: "PNG is universally supported across all platforms and software. Some legacy applications may not support WebP." },
      { q: "Is this tool private?", a: "Yes. All conversion happens locally in your browser. Your files are never uploaded anywhere." },
    ],
    relatedSlugs: ["png-to-webp", "heic-to-jpg", "svg-to-png"],
  },
  {
    slug: "jpg-to-png",
    categorySlug: "image",
    name: "JPG to PNG Converter",
    title: "Convert JPG to PNG Online Free — Smart Converter",
    description:
      "Convert JPG images to high-quality PNG format with transparency support. Perfect for graphics, logos, and images requiring a transparent background.",
    h1: "Convert JPG to PNG Online",
    inputFormat: "JPG",
    outputFormat: "PNG",
    howToSteps: [
      { text: "Launch the Image Converter from the workspace below." },
      { text: "Upload your JPG file via drag-and-drop or file browser." },
      { text: "Select PNG as the target output format." },
      { text: "Click Convert to process and download your new PNG file." },
    ],
    faqs: [
      { q: "Does JPG to PNG conversion improve quality?", a: "PNG is lossless, so there is no additional compression. However, the original JPG artifacts remain since they're already baked in." },
      { q: "Does the output support transparency?", a: "Yes. PNG output supports an alpha channel. Note that a transparent background can only be added if the source had one." },
    ],
    relatedSlugs: ["png-to-jpg", "jpg-to-webp", "png-to-webp"],
  },
  {
    slug: "png-to-jpg",
    categorySlug: "image",
    name: "PNG to JPG Converter",
    title: "Convert PNG to JPG Online Free — Smart Converter",
    description:
      "Convert PNG images to smaller JPG files instantly. Reduce file size significantly with adjustable quality. Perfect for web use and sharing.",
    h1: "Convert PNG to JPG Online",
    inputFormat: "PNG",
    outputFormat: "JPG",
    howToSteps: [
      { text: "Open the Image Converter workspace below." },
      { text: "Drop your PNG file into the upload area." },
      { text: "Select JPG as the output format and adjust quality to your preference." },
      { text: "Convert and download your compressed JPG image." },
    ],
    faqs: [
      { q: "Will my transparent background be preserved?", a: "No. JPG does not support transparency. Transparent areas will be filled with white by default." },
      { q: "Which is better for web — PNG or JPG?", a: "JPG is better for photographs and complex images where smaller file size matters. PNG is better for graphics, text, and images needing transparency." },
    ],
    relatedSlugs: ["jpg-to-png", "png-to-webp", "webp-to-png"],
  },
  {
    slug: "jpg-to-webp",
    categorySlug: "image",
    name: "JPG to WebP Converter",
    title: "Convert JPG to WebP Online Free — Smart Converter",
    description:
      "Convert JPG images to modern WebP format for faster loading websites. Reduce file size by 25-60% while maintaining visual quality. Free and instant.",
    h1: "Convert JPG to WebP Online",
    inputFormat: "JPG",
    outputFormat: "WebP",
    howToSteps: [
      { text: "Navigate to the Image Converter in the workspace." },
      { text: "Upload your JPG file using drag-and-drop or file picker." },
      { text: "Choose WebP as the output format and set your desired quality level." },
      { text: "Click Convert and download your optimized WebP image." },
    ],
    faqs: [
      { q: "Is WebP better than JPG?", a: "WebP typically offers 25-35% smaller file sizes than JPG at the same visual quality, making it ideal for web performance." },
      { q: "What browsers support WebP?", a: "WebP is supported in Chrome, Firefox, Safari, Edge, and all modern browsers. Legacy browsers like Internet Explorer do not support it." },
    ],
    relatedSlugs: ["webp-to-jpg", "png-to-webp", "jpg-to-png"],
  },
  {
    slug: "webp-to-jpg",
    categorySlug: "image",
    name: "WebP to JPG Converter",
    title: "Convert WebP to JPG Online Free — Smart Converter",
    description:
      "Convert WebP images to universally compatible JPG format. Perfect for sharing images on platforms that don't support WebP or for editing in older software.",
    h1: "Convert WebP to JPG Online",
    inputFormat: "WebP",
    outputFormat: "JPG",
    howToSteps: [
      { text: "Open the Image Converter tab in the workspace." },
      { text: "Upload your WebP image via drag-and-drop." },
      { text: "Select JPG as the output format. Adjust the quality slider as needed." },
      { text: "Convert and download your JPG file." },
    ],
    faqs: [
      { q: "Why convert WebP to JPG?", a: "JPG is the most widely supported image format. Some social media platforms, CMS tools, and legacy applications do not accept WebP." },
      { q: "Does converting reduce quality?", a: "JPG uses lossy compression, so there is some quality loss during encoding. We recommend quality 90+ for the best balance." },
    ],
    relatedSlugs: ["jpg-to-webp", "webp-to-png", "png-to-jpg"],
  },
  {
    slug: "heic-to-jpg",
    categorySlug: "image",
    name: "HEIC to JPG Converter",
    title: "Convert HEIC to JPG Online Free — Smart Converter",
    description:
      "Convert HEIC/HEIF photos from iPhone and iPad to universally compatible JPG format. Works entirely in your browser — no uploads needed.",
    h1: "Convert HEIC to JPG Online",
    inputFormat: "HEIC",
    outputFormat: "JPG",
    howToSteps: [
      { text: "Open the Image Converter in the workspace." },
      { text: "Upload your HEIC file (from your iPhone or iPad)." },
      { text: "Select JPG as the output format." },
      { text: "Convert and download your file as a standard JPG image." },
    ],
    faqs: [
      { q: "What is HEIC?", a: "HEIC (High Efficiency Image Container) is Apple's default photo format on iOS 11 and later. It stores images more efficiently than JPG but has limited compatibility." },
      { q: "Can I convert multiple HEIC files?", a: "Yes. Drop multiple HEIC files into the workspace and convert them all at once." },
      { q: "Is my privacy protected?", a: "Absolutely. All conversion happens locally in your browser. Your photos never leave your device." },
    ],
    relatedSlugs: ["png-to-jpg", "svg-to-png", "png-to-webp"],
  },
  {
    slug: "svg-to-png",
    categorySlug: "image",
    name: "SVG to PNG Converter",
    title: "Convert SVG to PNG Online Free — Smart Converter",
    description:
      "Convert SVG vector graphics to high-resolution PNG images. Perfect for using vector icons and illustrations in applications that require raster formats.",
    h1: "Convert SVG to PNG Online",
    inputFormat: "SVG",
    outputFormat: "PNG",
    howToSteps: [
      { text: "Open the Image Converter in the workspace." },
      { text: "Drag and drop your SVG file into the upload area." },
      { text: "Select PNG as the output format. Optionally set a custom output size." },
      { text: "Click Convert to rasterize your SVG to a crisp PNG image." },
    ],
    faqs: [
      { q: "What resolution will the PNG be?", a: "By default, SVG is rendered at its intrinsic size. You can set custom width and height before converting for higher resolution output." },
      { q: "Can I convert SVG to other formats?", a: "Yes. You can also convert SVG to JPG and WebP using this tool." },
    ],
    relatedSlugs: ["png-to-webp", "heic-to-jpg", "webp-to-png"],
  },
  {
    slug: "gif-to-webp",
    categorySlug: "image",
    name: "GIF to WebP Converter",
    title: "Convert GIF to WebP Online Free — Smart Converter",
    description:
      "Convert animated and static GIF images to modern WebP format. Reduce file size significantly while preserving animation. Perfect for websites and apps.",
    h1: "Convert GIF to WebP Online",
    inputFormat: "GIF",
    outputFormat: "WebP",
    howToSteps: [
      { text: "Open the Image Converter in the workspace." },
      { text: "Upload your GIF file via drag-and-drop or file browser." },
      { text: "Select WebP as the output format." },
      { text: "Click Convert and download your optimized WebP image." },
    ],
    faqs: [
      { q: "Does WebP support animation?", a: "Yes. WebP supports both animated and static images just like GIF, but with much better compression." },
      { q: "How much smaller will the file be?", a: "Animated WebP is typically 30-60% smaller than the equivalent GIF at similar quality." },
    ],
    relatedSlugs: ["webp-to-gif", "png-to-webp", "jpg-to-webp"],
  },
  {
    slug: "webp-to-gif",
    categorySlug: "image",
    name: "WebP to GIF Converter",
    title: "Convert WebP to GIF Online Free — Smart Converter",
    description:
      "Convert WebP images back to universally compatible GIF format. Perfect for sharing on platforms that only support traditional GIF images.",
    h1: "Convert WebP to GIF Online",
    inputFormat: "WebP",
    outputFormat: "GIF",
    howToSteps: [
      { text: "Open the Image Converter in the workspace." },
      { text: "Upload your WebP file." },
      { text: "Select GIF as the output format." },
      { text: "Convert and download your GIF file, compatible everywhere." },
    ],
    faqs: [
      { q: "Why convert WebP to GIF?", a: "GIF is supported everywhere — including older platforms, email clients, and social media tools that don't accept WebP." },
      { q: "Will I lose quality?", a: "GIF is limited to 256 colors per frame, so complex images may show banding. Simple graphics and animations convert well." },
    ],
    relatedSlugs: ["gif-to-webp", "webp-to-png", "webp-to-jpg"],
  },
  {
    slug: "bmp-to-png",
    categorySlug: "image",
    name: "BMP to PNG Converter",
    title: "Convert BMP to PNG Online Free — Smart Converter",
    description:
      "Convert BMP bitmap images to compressed PNG format. Reduce file size dramatically while preserving quality. Perfect for archiving and web use.",
    h1: "Convert BMP to PNG Online",
    inputFormat: "BMP",
    outputFormat: "PNG",
    howToSteps: [
      { text: "Open the Image Converter in the workspace." },
      { text: "Upload your BMP file." },
      { text: "Select PNG as the output format." },
      { text: "Convert and download your compressed PNG file." },
    ],
    faqs: [
      { q: "How much smaller will PNG be?", a: "BMP is uncompressed, so PNG can reduce file size by 50-80% with no quality loss due to PNG's lossless compression." },
      { q: "Is PNG better than BMP?", a: "Yes. PNG offers lossless compression with full color support, transparency, and much smaller file sizes than BMP." },
    ],
    relatedSlugs: ["tiff-to-jpg", "svg-to-png", "png-to-jpg"],
  },
  {
    slug: "tiff-to-jpg",
    categorySlug: "image",
    name: "TIFF to JPG Converter",
    title: "Convert TIFF to JPG Online Free — Smart Converter",
    description:
      "Convert TIFF images to compact JPG format. Perfect for sharing high-resolution scanned documents and photographs in a universally supported format.",
    h1: "Convert TIFF to JPG Online",
    inputFormat: "TIFF",
    outputFormat: "JPG",
    howToSteps: [
      { text: "Open the Image Converter in the workspace." },
      { text: "Upload your TIFF file." },
      { text: "Select JPG as the output format and adjust quality." },
      { text: "Convert and download your compressed JPG image." },
    ],
    faqs: [
      { q: "Why convert TIFF to JPG?", a: "TIFF files are very large and not widely supported on the web. JPG offers universal compatibility with much smaller file sizes." },
      { q: "Will multi-page TIFFs be handled?", a: "Each page of a multi-page TIFF is converted to a separate JPG image." },
    ],
    relatedSlugs: ["bmp-to-png", "svg-to-png", "heic-to-jpg"],
  },
  {
    slug: "png-to-ico",
    categorySlug: "image",
    name: "PNG to ICO Converter",
    title: "Convert PNG to ICO Online Free — Smart Converter",
    description:
      "Convert PNG images to ICO format for use as Windows application icons and website favicons. Generate professional icons instantly.",
    h1: "Convert PNG to ICO Online",
    inputFormat: "PNG",
    outputFormat: "ICO",
    howToSteps: [
      { text: "Open the Image Converter in the workspace." },
      { text: "Upload your PNG file." },
      { text: "Select ICO as the output format." },
      { text: "Convert and download your icon file, ready to use." },
    ],
    faqs: [
      { q: "What size will the ICO be?", a: "The ICO is generated from your PNG at its native resolution. For best results, start with a square image at least 64x64 pixels." },
      { q: "Can I use this for website favicons?", a: "Yes. ICO is the standard format for website favicons and is supported by all major browsers." },
    ],
    relatedSlugs: ["svg-to-png", "png-to-webp", "jpg-to-png"],
  },
  {
    slug: "heic-to-png",
    categorySlug: "image",
    name: "HEIC to PNG Converter",
    title: "Convert HEIC to PNG Online Free — Smart Converter",
    description:
      "Convert HEIC/HEIF photos from iPhone and iPad to PNG format with transparency support. No uploads, completely private.",
    h1: "Convert HEIC to PNG Online",
    inputFormat: "HEIC",
    outputFormat: "PNG",
    howToSteps: [
      { text: "Open the Image Converter in the workspace." },
      { text: "Upload your HEIC file from your iPhone or iPad." },
      { text: "Select PNG as the output format." },
      { text: "Convert and download your PNG file with full quality." },
    ],
    faqs: [
      { q: "Why convert HEIC to PNG instead of JPG?", a: "PNG is lossless and supports transparency, making it better for graphics and images where preserving every detail matters." },
      { q: "Is this compatible with all iOS versions?", a: "Yes. HEIC photos from any iOS device running iOS 11 or later are supported." },
    ],
    relatedSlugs: ["heic-to-jpg", "png-to-webp", "svg-to-png"],
  },
  {
    slug: "avif-to-png",
    categorySlug: "image",
    name: "AVIF to PNG Converter",
    title: "Convert AVIF to PNG Online Free — Smart Converter",
    description:
      "Convert AVIF images to widely compatible PNG format. AVIF offers great compression, but PNG ensures your images work everywhere.",
    h1: "Convert AVIF to PNG Online",
    inputFormat: "AVIF",
    outputFormat: "PNG",
    howToSteps: [
      { text: "Open the Image Converter in the workspace." },
      { text: "Upload your AVIF file." },
      { text: "Select PNG as the output format." },
      { text: "Convert and download your universally compatible PNG image." },
    ],
    faqs: [
      { q: "What is AVIF?", a: "AVIF is a modern image format based on the AV1 video codec. It offers excellent compression but limited browser support." },
      { q: "Why convert from AVIF to PNG?", a: "PNG has universal support across all browsers, operating systems, and image editors, while AVIF is still gaining adoption." },
    ],
    relatedSlugs: ["png-to-avif", "jpg-to-avif", "heic-to-jpg"],
  },
  {
    slug: "png-to-avif",
    categorySlug: "image",
    name: "PNG to AVIF Converter",
    title: "Convert PNG to AVIF Online Free — Smart Converter",
    description:
      "Convert PNG images to next-generation AVIF format for superior compression. Achieve smaller files than WebP while maintaining high quality.",
    h1: "Convert PNG to AVIF Online",
    inputFormat: "PNG",
    outputFormat: "AVIF",
    howToSteps: [
      { text: "Open the Image Converter in the workspace." },
      { text: "Upload your PNG file." },
      { text: "Select AVIF as the output format." },
      { text: "Convert and download your next-gen AVIF image." },
    ],
    faqs: [
      { q: "Is AVIF better than WebP?", a: "AVIF typically offers 20-30% better compression than WebP at the same quality level, making it the most efficient image format available." },
      { q: "What browsers support AVIF?", a: "Chrome, Firefox, and Opera support AVIF. Safari added support in version 16. Edge is adding support." },
    ],
    relatedSlugs: ["jpg-to-avif", "avif-to-png", "png-to-webp"],
  },
  {
    slug: "jpg-to-avif",
    categorySlug: "image",
    name: "JPG to AVIF Converter",
    title: "Convert JPG to AVIF Online Free — Smart Converter",
    description:
      "Convert JPG images to ultra-efficient AVIF format. Reduce file sizes by up to 50% compared to JPG while maintaining visual quality.",
    h1: "Convert JPG to AVIF Online",
    inputFormat: "JPG",
    outputFormat: "AVIF",
    howToSteps: [
      { text: "Open the Image Converter in the workspace." },
      { text: "Upload your JPG file." },
      { text: "Select AVIF as the output format." },
      { text: "Convert and download your compressed AVIF image." },
    ],
    faqs: [
      { q: "How much smaller will my images be?", a: "AVIF typically achieves 50% smaller files than JPG at the same perceptual quality, making it ideal for performance-critical websites." },
      { q: "Can I use AVIF on my website?", a: "Yes. Use the <picture> element with AVIF as the primary source and JPG/WebP fallback for maximum browser compatibility." },
    ],
    relatedSlugs: ["png-to-avif", "avif-to-png", "jpg-to-webp"],
  },
  {
    slug: "image-to-webp",
    categorySlug: "image",
    name: "Image to WebP Converter",
    title: "Convert Images to WebP Online Free — Smart Converter",
    description:
      "Convert any image format — PNG, JPG, GIF, BMP, TIFF — to modern WebP format. Reduce file sizes and speed up your website.",
    h1: "Convert Any Image to WebP Online",
    inputFormat: "Any Image",
    outputFormat: "WebP",
    howToSteps: [
      { text: "Open the Image Converter in the workspace." },
      { text: "Upload any image file (PNG, JPG, GIF, BMP, TIFF, SVG)." },
      { text: "Select WebP as the output format and adjust quality." },
      { text: "Convert and download your optimized WebP image." },
    ],
    faqs: [
      { q: "What image formats can I convert to WebP?", a: "Any format supported by the converter: PNG, JPG, GIF, BMP, TIFF, SVG, and HEIC." },
      { q: "Why use WebP?", a: "WebP offers superior compression with both lossy and lossless modes, plus animation support. It's the most versatile web image format." },
    ],
    relatedSlugs: ["image-to-png", "png-to-webp", "jpg-to-webp"],
  },
  {
    slug: "image-to-png",
    categorySlug: "image",
    name: "Image to PNG Converter",
    title: "Convert Images to PNG Online Free — Smart Converter",
    description:
      "Convert any image format to high-quality PNG with lossless compression. Perfect for preserving transparency and detail across all platforms.",
    h1: "Convert Any Image to PNG Online",
    inputFormat: "Any Image",
    outputFormat: "PNG",
    howToSteps: [
      { text: "Open the Image Converter in the workspace." },
      { text: "Upload any image file." },
      { text: "Select PNG as the output format." },
      { text: "Convert and download your lossless PNG image." },
    ],
    faqs: [
      { q: "Does PNG preserve transparency?", a: "Yes. PNG supports full alpha-channel transparency, making it the best format for logos, icons, and graphics." },
      { q: "Why convert to PNG?", a: "PNG is universally supported, lossless, and handles transparency. It's the safest format for sharing high-quality images." },
    ],
    relatedSlugs: ["image-to-webp", "png-to-jpg", "svg-to-png"],
  },

  // ── AUDIO TOOLS ──
  {
    slug: "mp3-to-wav",
    categorySlug: "audio",
    name: "MP3 to WAV Converter",
    title: "Convert MP3 to WAV Online Free — Smart Converter",
    description:
      "Convert MP3 audio files to high-quality WAV format instantly in your browser. Perfect for audio editing, production, and applications requiring uncompressed audio.",
    h1: "Convert MP3 to WAV Online",
    inputFormat: "MP3",
    outputFormat: "WAV",
    howToSteps: [
      { text: "Open the Audio Converter tab in the workspace below." },
      { text: "Upload your MP3 file by dragging it into the dropzone or clicking to browse." },
      { text: "Select WAV as the output format." },
      { text: "Click Convert and download your uncompressed WAV file." },
    ],
    faqs: [
      { q: "Why convert MP3 to WAV?", a: "WAV is uncompressed, making it ideal for audio editing, professional production, and applications where sound quality is critical." },
      { q: "Will the file size be larger?", a: "Yes. WAV files are significantly larger than MP3 since they contain uncompressed audio data. A 5MB MP3 may become 50MB+ as WAV." },
      { q: "Is this tool free?", a: "Yes, completely free with no limits on file size or number of conversions." },
    ],
    relatedSlugs: ["wav-to-mp3", "mp3-to-ogg", "m4a-to-mp3"],
  },
  {
    slug: "wav-to-mp3",
    categorySlug: "audio",
    name: "WAV to MP3 Converter",
    title: "Convert WAV to MP3 Online Free — Smart Converter",
    description:
      "Convert WAV audio files to compressed MP3 format. Reduce file size dramatically while keeping excellent audio quality. Perfect for portable devices and sharing.",
    h1: "Convert WAV to MP3 Online",
    inputFormat: "WAV",
    outputFormat: "MP3",
    howToSteps: [
      { text: "Open the Audio Converter in the workspace." },
      { text: "Upload your WAV file via drag-and-drop." },
      { text: "Select MP3 as the output format and choose your preferred bitrate." },
      { text: "Convert and download your compressed MP3 file." },
    ],
    faqs: [
      { q: "What MP3 bitrate should I use?", a: "320 kbps for near-CD quality, 256 kbps for excellent quality with good compression, or 192 kbps for a balance of quality and file size." },
      { q: "Will I lose quality?", a: "MP3 is lossy, so some audio data is discarded. At higher bitrates (256-320 kbps), the difference is barely noticeable to most listeners." },
    ],
    relatedSlugs: ["mp3-to-wav", "mp3-to-ogg", "m4a-to-mp3"],
  },
  {
    slug: "mp3-to-ogg",
    categorySlug: "audio",
    name: "MP3 to OGG Converter",
    title: "Convert MP3 to OGG Online Free — Smart Converter",
    description:
      "Convert MP3 files to OGG Vorbis format for better compression and open-source compatibility. OGG often achieves smaller files than MP3 at the same quality.",
    h1: "Convert MP3 to OGG Online",
    inputFormat: "MP3",
    outputFormat: "OGG",
    howToSteps: [
      { text: "Open the Audio Converter in the workspace." },
      { text: "Upload your MP3 file." },
      { text: "Select OGG Vorbis as the output format." },
      { text: "Click Convert and download your OGG audio file." },
    ],
    faqs: [
      { q: "Is OGG better than MP3?", a: "OGG Vorbis offers better sound quality than MP3 at the same bitrate and is completely patent-free and open-source." },
      { q: "What devices support OGG?", a: "OGG is supported on Android, Linux, Firefox, Chrome, and many media players. iOS does not natively support OGG." },
    ],
    relatedSlugs: ["mp3-to-wav", "wav-to-mp3", "m4a-to-mp3"],
  },
  {
    slug: "m4a-to-mp3",
    categorySlug: "audio",
    name: "M4A to MP3 Converter",
    title: "Convert M4A to MP3 Online Free — Smart Converter",
    description:
      "Convert M4A (AAC) audio files to universally compatible MP3 format. Works with Apple Music, iTunes, and other M4A sources. Free and private.",
    h1: "Convert M4A to MP3 Online",
    inputFormat: "M4A",
    outputFormat: "MP3",
    howToSteps: [
      { text: "Open the Audio Converter in the workspace." },
      { text: "Upload your M4A file." },
      { text: "Select MP3 as the output format." },
      { text: "Convert and download your MP3 file, compatible with any device." },
    ],
    faqs: [
      { q: "What is M4A?", a: "M4A is Apple's preferred audio format, typically encoded with AAC. It's used in iTunes, Apple Music, and iOS devices." },
      { q: "Is M4A better quality than MP3?", a: "AAC (M4A) generally achieves better quality than MP3 at the same bitrate. However, MP3 is more widely supported." },
    ],
    relatedSlugs: ["mp3-to-wav", "wav-to-mp3", "mp3-to-ogg"],
  },
  {
    slug: "ogg-to-mp3",
    categorySlug: "audio",
    name: "OGG to MP3 Converter",
    title: "Convert OGG to MP3 Online Free — Smart Converter",
    description:
      "Convert OGG Vorbis audio files to universally compatible MP3 format. Perfect for playing OGG files on devices and platforms that only support MP3.",
    h1: "Convert OGG to MP3 Online",
    inputFormat: "OGG",
    outputFormat: "MP3",
    howToSteps: [
      { text: "Open the Audio Converter in the workspace." },
      { text: "Upload your OGG file." },
      { text: "Select MP3 as the output format." },
      { text: "Convert and download your MP3 file." },
    ],
    faqs: [
      { q: "Why convert OGG to MP3?", a: "MP3 has near-universal support across all devices, media players, and platforms. OGG support is more limited." },
      { q: "Will I lose quality?", a: "OGG to MP3 involves re-compressing lossy to lossy, so some generational quality loss occurs. Use a high bitrate like 320kbps to minimize this." },
    ],
    relatedSlugs: ["mp3-to-ogg", "mp3-to-wav", "flac-to-mp3"],
  },
  {
    slug: "mp3-to-flac",
    categorySlug: "audio",
    name: "MP3 to FLAC Converter",
    title: "Convert MP3 to FLAC Online Free — Smart Converter",
    description:
      "Convert MP3 audio files to lossless FLAC format. While the original compression artifacts remain, FLAC allows for lossless archival and further processing.",
    h1: "Convert MP3 to FLAC Online",
    inputFormat: "MP3",
    outputFormat: "FLAC",
    howToSteps: [
      { text: "Open the Audio Converter in the workspace." },
      { text: "Upload your MP3 file." },
      { text: "Select FLAC as the output format." },
      { text: "Convert and download your FLAC file." },
    ],
    faqs: [
      { q: "Can FLAC restore lost quality from MP3?", a: "No. FLAC stores the audio as-is. If the MP3 already discarded data, FLAC preserves that exact state without adding more compression." },
      { q: "Why convert MP3 to FLAC?", a: "FLAC is ideal for archival. You can convert FLAC to any other format later without further quality loss, unlike MP3." },
    ],
    relatedSlugs: ["flac-to-mp3", "wav-to-mp3", "mp3-to-ogg"],
  },
  {
    slug: "flac-to-mp3",
    categorySlug: "audio",
    name: "FLAC to MP3 Converter",
    title: "Convert FLAC to MP3 Online Free — Smart Converter",
    description:
      "Convert lossless FLAC audio files to compressed MP3 format. Perfect for saving space on portable devices while keeping excellent audio quality.",
    h1: "Convert FLAC to MP3 Online",
    inputFormat: "FLAC",
    outputFormat: "MP3",
    howToSteps: [
      { text: "Open the Audio Converter in the workspace." },
      { text: "Upload your FLAC file." },
      { text: "Select MP3 as the output format and choose your bitrate." },
      { text: "Convert and download your compressed MP3 file." },
    ],
    faqs: [
      { q: "What bitrate should I use for FLAC to MP3?", a: "320kbps preserves nearly all audible detail from the FLAC source. 256kbps is an excellent balance of quality and size." },
      { q: "Will the MP3 sound as good as the FLAC?", a: "At high bitrates (256-320kbps), most listeners cannot distinguish MP3 from the original FLAC in blind tests." },
    ],
    relatedSlugs: ["mp3-to-flac", "wav-to-mp3", "m4a-to-mp3"],
  },
  {
    slug: "wma-to-mp3",
    categorySlug: "audio",
    name: "WMA to MP3 Converter",
    title: "Convert WMA to MP3 Online Free — Smart Converter",
    description:
      "Convert Windows Media Audio (WMA) files to universally compatible MP3 format. Works with audio from Windows Media Player and other WMA sources.",
    h1: "Convert WMA to MP3 Online",
    inputFormat: "WMA",
    outputFormat: "MP3",
    howToSteps: [
      { text: "Open the Audio Converter in the workspace." },
      { text: "Upload your WMA file." },
      { text: "Select MP3 as the output format." },
      { text: "Convert and download your MP3 file, compatible with any device." },
    ],
    faqs: [
      { q: "What is WMA?", a: "WMA (Windows Media Audio) is a Microsoft audio format primarily used in Windows Media Player and older Windows applications." },
      { q: "Why convert WMA to MP3?", a: "MP3 is compatible with virtually all devices, media players, and software. WMA has limited support outside the Windows ecosystem." },
    ],
    relatedSlugs: ["aac-to-mp3", "m4a-to-mp3", "flac-to-mp3"],
  },
  {
    slug: "aac-to-mp3",
    categorySlug: "audio",
    name: "AAC to MP3 Converter",
    title: "Convert AAC to MP3 Online Free — Smart Converter",
    description:
      "Convert AAC audio files to universally supported MP3 format. Perfect for audio from iTunes, YouTube, and modern streaming platforms.",
    h1: "Convert AAC to MP3 Online",
    inputFormat: "AAC",
    outputFormat: "MP3",
    howToSteps: [
      { text: "Open the Audio Converter in the workspace." },
      { text: "Upload your AAC file." },
      { text: "Select MP3 as the output format." },
      { text: "Convert and download your MP3 file." },
    ],
    faqs: [
      { q: "What is AAC?", a: "AAC (Advanced Audio Coding) is the standard audio format for YouTube, iTunes, Apple Music, and most modern streaming services." },
      { q: "Is AAC better than MP3?", a: "AAC generally offers better quality than MP3 at the same bitrate, but MP3 has broader compatibility with older devices." },
    ],
    relatedSlugs: ["wma-to-mp3", "m4a-to-mp3", "flac-to-mp3"],
  },
  {
    slug: "audio-to-mp3",
    categorySlug: "audio",
    name: "Audio to MP3 Converter",
    title: "Convert Any Audio to MP3 Online Free — Smart Converter",
    description:
      "Convert any audio format to MP3 — including WAV, OGG, FLAC, M4A, WMA, and AAC. Get universally compatible MP3 files instantly.",
    h1: "Convert Any Audio to MP3 Online",
    inputFormat: "Any Audio",
    outputFormat: "MP3",
    howToSteps: [
      { text: "Open the Audio Converter in the workspace." },
      { text: "Upload any audio file." },
      { text: "Select MP3 as the output format and choose your bitrate." },
      { text: "Convert and download your MP3 file." },
    ],
    faqs: [
      { q: "What audio formats can I convert to MP3?", a: "All supported formats: WAV, OGG, FLAC, M4A, WMA, AAC, and existing MP3 files." },
      { q: "What MP3 bitrate should I choose?", a: "320kbps for maximum quality, 256kbps for excellent quality with good compression, or 192kbps for smaller file sizes." },
    ],
    relatedSlugs: ["wav-to-mp3", "flac-to-mp3", "m4a-to-mp3"],
  },

  // ── VIDEO TOOLS ──
  {
    slug: "mp4-to-gif",
    categorySlug: "video",
    name: "MP4 to GIF Converter",
    title: "Convert MP4 to GIF Online Free — Smart Converter",
    description:
      "Convert MP4 video clips to animated GIFs instantly in your browser. Perfect for creating memes, social media content, and lightweight animations.",
    h1: "Convert MP4 to GIF Online",
    inputFormat: "MP4",
    outputFormat: "GIF",
    howToSteps: [
      { text: "Open the Video Converter tab in the workspace below." },
      { text: "Upload your MP4 video file." },
      { text: "Select Animated GIF as the output format." },
      { text: "Convert and download your GIF animation, ready to share." },
    ],
    faqs: [
      { q: "How long can the MP4 be?", a: "For best results with GIF output, keep clips under 10 seconds. Longer videos produce very large GIF files." },
      { q: "Why is the GIF file so large?", a: "GIF is an older format limited to 256 colors per frame, making it inefficient for video. Consider WebM or MP4 output for smaller files." },
    ],
    relatedSlugs: ["gif-to-mp4", "mp4-to-webm"],
  },
  {
    slug: "gif-to-mp4",
    categorySlug: "video",
    name: "GIF to MP4 Converter",
    title: "Convert GIF to MP4 Online Free — Smart Converter",
    description:
      "Convert animated GIFs to efficient MP4 video format. Reduce file size by 90%+ while preserving animation quality. Better for web performance and sharing.",
    h1: "Convert GIF to MP4 Online",
    inputFormat: "GIF",
    outputFormat: "MP4",
    howToSteps: [
      { text: "Open the Video Converter in the workspace." },
      { text: "Upload your animated GIF file." },
      { text: "Select MPEG-4 Video (.mp4) as the output format." },
      { text: "Convert and download your much smaller MP4 video." },
    ],
    faqs: [
      { q: "How much smaller will the MP4 be?", a: "MP4 compression typically reduces file size by 90-95% compared to the original GIF with much better quality." },
      { q: "Will the animation still loop?", a: "Yes. The MP4 output preserves the full animation. You can set it to loop in any video player." },
    ],
    relatedSlugs: ["mp4-to-gif", "mp4-to-webm"],
  },
  {
    slug: "mp4-to-webm",
    categorySlug: "video",
    name: "MP4 to WebM Converter",
    title: "Convert MP4 to WebM Online Free — Smart Converter",
    description:
      "Convert MP4 videos to WebM format for modern web delivery. WebM offers excellent compression and is the standard format for HTML5 video on the web.",
    h1: "Convert MP4 to WebM Online",
    inputFormat: "MP4",
    outputFormat: "WebM",
    howToSteps: [
      { text: "Open the Video Converter in the workspace." },
      { text: "Upload your MP4 video file." },
      { text: "Select WebM Video (.webm) as the output format." },
      { text: "Convert and download your WebM video optimized for the web." },
    ],
    faqs: [
      { q: "Is WebM better than MP4?", a: "WebM uses VP8/VP9 codecs which often achieve better compression than MP4's H.264 at the same quality. WebM is also royalty-free." },
      { q: "What browsers support WebM?", a: "Chrome, Firefox, Opera, and Edge support WebM natively. Safari added WebM support in recent versions." },
    ],
    relatedSlugs: ["mp4-to-gif", "gif-to-mp4"],
  },
  {
    slug: "mov-to-mp4",
    categorySlug: "video",
    name: "MOV to MP4 Converter",
    title: "Convert MOV to MP4 Online Free — Smart Converter",
    description:
      "Convert MOV files from QuickTime to universally compatible MP4 format. Works with iPhone videos, screen recordings, and any MOV source.",
    h1: "Convert MOV to MP4 Online",
    inputFormat: "MOV",
    outputFormat: "MP4",
    howToSteps: [
      { text: "Open the Video Converter in the workspace." },
      { text: "Upload your MOV file." },
      { text: "Select MPEG-4 Video (.mp4) as the output format." },
      { text: "Convert and download your MP4 video." },
    ],
    faqs: [
      { q: "Why convert MOV to MP4?", a: "MP4 is more widely supported than MOV across devices, web platforms, and media players." },
      { q: "Will I lose quality?", a: "The conversion uses high-quality H.264 encoding. At default settings, quality is preserved with efficient compression." },
    ],
    relatedSlugs: ["avi-to-mp4", "mkv-to-mp4", "mp4-to-webm"],
  },
  {
    slug: "avi-to-mp4",
    categorySlug: "video",
    name: "AVI to MP4 Converter",
    title: "Convert AVI to MP4 Online Free — Smart Converter",
    description:
      "Convert AVI video files to modern MP4 format with H.264 compression. Reduce file size significantly while maintaining excellent video quality.",
    h1: "Convert AVI to MP4 Online",
    inputFormat: "AVI",
    outputFormat: "MP4",
    howToSteps: [
      { text: "Open the Video Converter in the workspace." },
      { text: "Upload your AVI file." },
      { text: "Select MPEG-4 Video (.mp4) as the output." },
      { text: "Convert and download your compressed MP4 file." },
    ],
    faqs: [
      { q: "Why convert AVI to MP4?", a: "AVI files are large and lack modern compression. MP4 with H.264 is universally supported and dramatically smaller." },
      { q: "How much smaller will the file be?", a: "MP4 compression typically reduces AVI file sizes by 60-80% while maintaining comparable quality." },
    ],
    relatedSlugs: ["mov-to-mp4", "mkv-to-mp4", "mp4-to-webm"],
  },
  {
    slug: "mkv-to-mp4",
    categorySlug: "video",
    name: "MKV to MP4 Converter",
    title: "Convert MKV to MP4 Online Free — Smart Converter",
    description:
      "Convert MKV video files to widely compatible MP4 format. Perfect for playing Matroska videos on devices and platforms that only support MP4.",
    h1: "Convert MKV to MP4 Online",
    inputFormat: "MKV",
    outputFormat: "MP4",
    howToSteps: [
      { text: "Open the Video Converter in the workspace." },
      { text: "Upload your MKV file." },
      { text: "Select MPEG-4 Video (.mp4) as the output format." },
      { text: "Convert and download your MP4 video." },
    ],
    faqs: [
      { q: "What is MKV?", a: "MKV (Matroska Video) is a flexible container format popular for high-definition video, often used for Blu-ray rips and HD content." },
      { q: "Is MP4 better than MKV?", a: "MP4 has broader device and platform support. MKV supports more advanced features like multiple audio tracks and subtitles." },
    ],
    relatedSlugs: ["mov-to-mp4", "avi-to-mp4", "webm-to-mp4"],
  },
  {
    slug: "webm-to-mp4",
    categorySlug: "video",
    name: "WebM to MP4 Converter",
    title: "Convert WebM to MP4 Online Free — Smart Converter",
    description:
      "Convert WebM videos to universally compatible MP4 format. Perfect for sharing WebM videos on platforms that don't support the format.",
    h1: "Convert WebM to MP4 Online",
    inputFormat: "WebM",
    outputFormat: "MP4",
    howToSteps: [
      { text: "Open the Video Converter in the workspace." },
      { text: "Upload your WebM file." },
      { text: "Select MPEG-4 Video (.mp4) as the output." },
      { text: "Convert and download your MP4 file." },
    ],
    faqs: [
      { q: "Why convert WebM to MP4?", a: "MP4 is supported everywhere — iOS, Windows, macOS, smart TVs, and most media players. WebM support is limited to modern browsers." },
      { q: "Will subtitles and metadata be preserved?", a: "Basic video content is preserved. Advanced WebM features like chapter markers may not transfer to MP4." },
    ],
    relatedSlugs: ["mp4-to-webm", "mov-to-mp4", "mkv-to-mp4"],
  },
  {
    slug: "video-to-gif",
    categorySlug: "video",
    name: "Video to GIF Converter",
    title: "Convert Video to GIF Online Free — Smart Converter",
    description:
      "Convert any video clip to an animated GIF. Extract a short sequence from MP4, MOV, WebM, or AVI and turn it into a shareable GIF.",
    h1: "Convert Video to GIF Online",
    inputFormat: "Video",
    outputFormat: "GIF",
    howToSteps: [
      { text: "Open the Video Converter in the workspace." },
      { text: "Upload your video file." },
      { text: "Select Animated GIF as the output format." },
      { text: "Convert and download your animated GIF." },
    ],
    faqs: [
      { q: "What video formats can I convert to GIF?", a: "MP4, MOV, AVI, WebM, and MKV are all supported for GIF conversion." },
      { q: "How long should my clip be?", a: "Keep clips under 10 seconds for reasonable file sizes. Longer videos produce very large GIF files." },
    ],
    relatedSlugs: ["mp4-to-gif", "video-to-mp3", "mp4-to-webm"],
  },
  {
    slug: "video-to-mp3",
    categorySlug: "video",
    name: "Video to MP3 Converter",
    title: "Extract MP3 from Video Online Free — Smart Converter",
    description:
      "Extract audio from video files and save as MP3. Perfect for grabbing music from videos, podcasts, and recordings.",
    h1: "Extract MP3 from Video Online",
    inputFormat: "Video",
    outputFormat: "MP3",
    howToSteps: [
      { text: "Open the Video Converter in the workspace." },
      { text: "Upload your video file." },
      { text: "Select 'Extract MP3 Audio' as the output option." },
      { text: "Convert and download the audio track as an MP3 file." },
    ],
    faqs: [
      { q: "What video formats support audio extraction?", a: "MP4, MOV, AVI, WebM, and MKV — virtually any video format with an audio track." },
      { q: "What quality will the MP3 be?", a: "The MP3 is extracted at high bitrate, preserving the original audio quality from the video source." },
    ],
    relatedSlugs: ["video-to-gif", "mp4-to-gif", "audio-to-mp3"],
  },

  // ── PDF TOOLS ──
  {
    slug: "jpg-to-pdf",
    categorySlug: "pdf",
    name: "JPG to PDF Converter",
    title: "Convert JPG to PDF Online Free — Smart Converter",
    description:
      "Convert JPG images to PDF documents instantly. Perfect for creating photo albums, scanning documents, and sharing images as a single PDF file. Private and free.",
    h1: "Convert JPG to PDF Online",
    inputFormat: "JPG",
    outputFormat: "PDF",
    howToSteps: [
      { text: "Open the PDF Compiler tab in the workspace below." },
      { text: "Upload one or more JPG images by dragging them into the dropzone." },
      { text: "Select 'Images to PDF' as the conversion type." },
      { text: "Click Convert and download your combined PDF document." },
    ],
    faqs: [
      { q: "Can I combine multiple JPGs into one PDF?", a: "Yes. Upload multiple images and they will be combined into a single PDF, with each image on its own page." },
      { q: "What image formats can I convert to PDF?", a: "You can convert JPG, PNG, WebP, and other image formats to PDF using this tool." },
    ],
    relatedSlugs: ["png-to-pdf", "pdf-to-jpg"],
  },
  {
    slug: "png-to-pdf",
    categorySlug: "pdf",
    name: "PNG to PDF Converter",
    title: "Convert PNG to PDF Online Free — Smart Converter",
    description:
      "Convert PNG images to PDF documents with a single click. Keep your transparent PNGs as crisp PDF pages. No quality loss, no uploads.",
    h1: "Convert PNG to PDF Online",
    inputFormat: "PNG",
    outputFormat: "PDF",
    howToSteps: [
      { text: "Open the PDF Compiler in the workspace." },
      { text: "Upload your PNG images via drag-and-drop." },
      { text: "Select 'Images to PDF' conversion." },
      { text: "Click Convert to generate and download your PDF." },
    ],
    faqs: [
      { q: "Is the PDF high quality?", a: "Yes. PNG images are embedded losslessly in the PDF, preserving full quality and transparency." },
      { q: "Can I rearrange pages before converting?", a: "Currently, pages are added in the order you upload them. Plan your upload order accordingly." },
    ],
    relatedSlugs: ["jpg-to-pdf", "pdf-to-jpg"],
  },
  {
    slug: "pdf-to-jpg",
    categorySlug: "pdf",
    name: "PDF to JPG Converter",
    title: "Convert PDF to JPG Online Free — Smart Converter",
    description:
      "Convert PDF pages to high-quality JPG images. Extract pages from PDF documents as individual images. Perfect for sharing previews and thumbnails.",
    h1: "Convert PDF to JPG Online",
    inputFormat: "PDF",
    outputFormat: "JPG",
    howToSteps: [
      { text: "Open the PDF Compiler in the workspace." },
      { text: "Upload your PDF file." },
      { text: "Select 'PDF to Images' as the conversion type." },
      { text: "Convert and download each page as a separate JPG image." },
    ],
    faqs: [
      { q: "Are multi-page PDFs supported?", a: "Yes. Each page is extracted as a separate JPG image and bundled into a ZIP file for download." },
      { q: "What resolution are the output images?", a: "Images are rendered at the PDF's native resolution, typically 72-300 DPI depending on the source document." },
    ],
    relatedSlugs: ["jpg-to-pdf", "png-to-pdf"],
  },
  {
    slug: "images-to-pdf",
    categorySlug: "pdf",
    name: "Images to PDF Converter",
    title: "Convert Images to PDF Online Free — Smart Converter",
    description:
      "Combine multiple images into a single PDF document. Supports JPG, PNG, WebP, and more. Perfect for creating photo albums, scanning documents, and archiving.",
    h1: "Convert Images to PDF Online",
    inputFormat: "Images",
    outputFormat: "PDF",
    howToSteps: [
      { text: "Open the PDF Compiler in the workspace." },
      { text: "Upload multiple images by dragging them into the dropzone." },
      { text: "Select 'Images to PDF' as the conversion type." },
      { text: "Click Convert to generate a multi-page PDF with all your images." },
    ],
    faqs: [
      { q: "How many images can I combine?", a: "There is no hard limit. You can add as many images as your browser memory allows." },
      { q: "What image formats are supported?", a: "JPG, PNG, WebP, AVIF, BMP, GIF, and TIFF are all supported." },
      { q: "Can I rearrange the image order?", a: "Currently, pages appear in the order you upload them. Plan your upload sequence accordingly." },
    ],
    relatedSlugs: ["jpg-to-pdf", "png-to-pdf", "photo-to-pdf"],
  },
  {
    slug: "photo-to-pdf",
    categorySlug: "pdf",
    name: "Photo to PDF Converter",
    title: "Convert Photos to PDF Online Free — Smart Converter",
    description:
      "Convert your photos and pictures into PDF documents. Create photo albums, portfolios, and document scans from your images.",
    h1: "Convert Photos to PDF Online",
    inputFormat: "Photo",
    outputFormat: "PDF",
    howToSteps: [
      { text: "Open the PDF Compiler in the workspace." },
      { text: "Upload your photos using drag-and-drop." },
      { text: "Select 'Images to PDF' conversion." },
      { text: "Convert and download your photo PDF." },
    ],
    faqs: [
      { q: "What's the difference between Photo to PDF and Image to PDF?", a: "They're the same tool. Photo to PDF is specifically optimized for camera photos and pictures." },
      { q: "Will my photos be compressed?", a: "Photos are embedded at their original resolution in the PDF, preserving full quality." },
    ],
    relatedSlugs: ["images-to-pdf", "jpg-to-pdf", "png-to-pdf"],
  },
  {
    slug: "pdf-to-png",
    categorySlug: "pdf",
    name: "PDF to PNG Converter",
    title: "Convert PDF to PNG Online Free — Smart Converter",
    description:
      "Convert PDF pages to high-quality PNG images with transparency support. Perfect for extracting graphics, logos, and illustrations from PDF files.",
    h1: "Convert PDF to PNG Online",
    inputFormat: "PDF",
    outputFormat: "PNG",
    howToSteps: [
      { text: "Open the PDF Compiler in the workspace." },
      { text: "Upload your PDF file." },
      { text: "Select 'PDF to Images' as the conversion type." },
      { text: "Choose PNG output format and download your extracted images." },
    ],
    faqs: [
      { q: "Why convert PDF to PNG instead of JPG?", a: "PNG supports transparency and lossless quality, making it better for graphics, logos, and illustrations extracted from PDFs." },
      { q: "Are multi-page PDFs supported?", a: "Yes. Each page is extracted as a separate PNG image, bundled in a ZIP file." },
    ],
    relatedSlugs: ["pdf-to-jpg", "images-to-pdf", "jpg-to-pdf"],
  },

  // ── CURRENCY TOOLS ──
  {
    slug: "usd-to-eur",
    categorySlug: "currency",
    name: "USD to EUR Converter",
    title: "Convert USD to EUR Online Free — Smart Converter",
    description:
      "Convert US Dollars to Euros at the live exchange rate. View historical trends with interactive charts. Free, instant, and no sign-up required.",
    h1: "Convert USD to EUR Online",
    inputFormat: "USD",
    outputFormat: "EUR",
    howToSteps: [
      { text: "Open the Currency Exchange tab in the workspace below." },
      { text: "Select USD as the source currency and EUR as the target." },
      { text: "Enter the amount you want to convert." },
      { text: "View the live conversion rate and historical trend chart instantly." },
    ],
    faqs: [
      { q: "Are the exchange rates live?", a: "Yes. Rates are fetched from a reliable API at the moment you open the tool." },
      { q: "Is this tool free?", a: "Yes, completely free with no limits on the number of conversions." },
    ],
    relatedSlugs: ["eur-to-usd", "usd-to-gbp", "usd-to-inr"],
  },
  {
    slug: "eur-to-usd",
    categorySlug: "currency",
    name: "EUR to USD Converter",
    title: "Convert EUR to USD Online Free — Smart Converter",
    description:
      "Convert Euros to US Dollars at the latest exchange rate. Interactive chart shows historical EUR/USD trends. Instant and 100% free.",
    h1: "Convert EUR to USD Online",
    inputFormat: "EUR",
    outputFormat: "USD",
    howToSteps: [
      { text: "Open the Currency Exchange tab in the workspace." },
      { text: "Set EUR as the source and USD as the target currency." },
      { text: "Enter the amount in Euros." },
      { text: "See the converted amount in USD plus the historical rate chart." },
    ],
    faqs: [
      { q: "How often are rates updated?", a: "Exchange rates are updated every time you open the tool. Rates come from a free public API." },
      { q: "Can I see historical data?", a: "Yes. The interactive chart shows exchange rate trends over the past several months." },
    ],
    relatedSlugs: ["usd-to-eur", "usd-to-gbp", "usd-to-inr"],
  },
  {
    slug: "usd-to-gbp",
    categorySlug: "currency",
    name: "USD to GBP Converter",
    title: "Convert USD to GBP Online Free — Smart Converter",
    description:
      "Convert US Dollars to British Pounds at the live exchange rate. View the USD/GBP historical chart. Fast, free, and works entirely in your browser.",
    h1: "Convert USD to GBP Online",
    inputFormat: "USD",
    outputFormat: "GBP",
    howToSteps: [
      { text: "Open the Currency Exchange tab in the workspace." },
      { text: "Select USD as source and GBP as target." },
      { text: "Enter the amount in Dollars." },
      { text: "Get the converted amount in Pounds with a historical rate chart." },
    ],
    faqs: [
      { q: "Is this rate the same as my bank's?", a: "We use mid-market rates from public APIs. Your bank may add a margin on top of the market rate." },
      { q: "Do I need an account?", a: "No account or sign-up needed. Just open the tool and convert." },
    ],
    relatedSlugs: ["usd-to-eur", "eur-to-usd", "usd-to-inr"],
  },
  {
    slug: "usd-to-inr",
    categorySlug: "currency",
    name: "USD to INR Converter",
    title: "Convert USD to INR Online Free — Smart Converter",
    description:
      "Convert US Dollars to Indian Rupees at the current exchange rate. Track USD/INR trends with the historical chart. Free, instant, no sign-up.",
    h1: "Convert USD to INR Online",
    inputFormat: "USD",
    outputFormat: "INR",
    howToSteps: [
      { text: "Open the Currency Exchange tab in the workspace." },
      { text: "Set USD as the source and INR as the target currency." },
      { text: "Enter the amount in Dollars." },
      { text: "View the converted Rupee amount and historical exchange rate chart." },
    ],
    faqs: [
      { q: "Is the USD to INR rate live?", a: "Yes. Rates are fetched live from a reliable exchange rate API." },
      { q: "Can I use this for large amounts?", a: "Absolutely. There are no limits on the amount you can convert." },
    ],
    relatedSlugs: ["usd-to-eur", "eur-to-usd", "usd-to-gbp"],
  },
]

export function getCategory(slug: string): CategoryDefinition | undefined {
  return categories.find((c) => c.slug === slug)
}

export function getTool(
  categorySlug: string,
  toolSlug: string,
): ToolDefinition | undefined {
  return toolData.find(
    (t) => t.categorySlug === categorySlug && t.slug === toolSlug,
  )
}

export function getToolsByCategory(categorySlug: string): ToolDefinition[] {
  return toolData.filter((t) => t.categorySlug === categorySlug)
}

export function getAllTools(): ToolDefinition[] {
  return toolData
}

export function generatePagePath(categorySlug: string, toolSlug?: string): string {
  if (toolSlug) {
    return `/convert/${categorySlug}/${toolSlug}`
  }
  return `/convert/${categorySlug}`
}
