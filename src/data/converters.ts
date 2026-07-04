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
      "heic-to-jpg",
      "svg-to-png",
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
    toolSlugs: ["mp3-to-wav", "wav-to-mp3", "mp3-to-ogg", "m4a-to-mp3"],
  },
  {
    slug: "video",
    name: "Video Converter",
    title: "Free Online Video Converter — Convert MP4, GIF, WebM & More",
    description:
      "Convert videos and animations between MP4, GIF, WebM, MOV, AVI, and MKV formats. Extract audio from video too. All client-side.",
    h1: "Free Online Video Converter",
    tabHash: "video",
    toolSlugs: ["mp4-to-gif", "gif-to-mp4", "mp4-to-webm"],
  },
  {
    slug: "pdf",
    name: "PDF Converter",
    title: "Free Online PDF Converter — Convert JPG, PNG to PDF & PDF to Images",
    description:
      "Convert images and documents to PDF, or extract images from PDF files. No file size limits, no uploads, completely private.",
    h1: "Free Online PDF Converter",
    tabHash: "pdf",
    toolSlugs: ["jpg-to-pdf", "png-to-pdf", "pdf-to-jpg"],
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
