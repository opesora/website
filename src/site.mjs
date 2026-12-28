// Release switches. While a URL is null the pages say that the public download
// is being prepared. Set it and every page shows the download button instead.
export const release = {
  press: null, // e.g. 'https://github.com/opesora/press/releases/latest'
  lite: '#download', // The section on the product page. Its files are in src/downloads.json.
};

// Guides that are on the website. While one is false, no page shows it or links to it.
export const guidesOnline = {
  press: true,
  lite: true,
};

export const domain = 'https://opesora.com';
export const email = 'info@opesora.com';
