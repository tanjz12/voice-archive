
module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/audio");

  eleventyConfig.addCollection("recordings", function (collectionApi) {
    return collectionApi
      .getFilteredByGlob("src/recordings/*.md")
      .sort((a, b) => b.date - a.date);
  });

  eleventyConfig.addFilter("isoDate", (dateObj) => {
    return new Date(dateObj).toISOString().split("T")[0];
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes"
    }
  };
};