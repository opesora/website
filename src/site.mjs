// Release switches. While a URL is null the pages say that the public download
// is being prepared. Set it and every page shows the download button instead.
export const release = {
  press: null, // e.g. 'https://github.com/opesora/press/releases/latest'
  lite: null, // e.g. 'https://opesora.com/download/desktop-lite'
};

// Guides that are on the website. While one is false, no page shows it or links to it.
export const guidesOnline = {
  press: false, // waits for the owner's approval
  lite: true,
};

export const domain = 'https://opesora.com';
export const email = 'info@opesora.com';
