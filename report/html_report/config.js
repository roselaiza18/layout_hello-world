report({
  "testSuite": "BackstopJS",
  "tests": [
    {
      "pair": {
        "reference": "..\\bitmaps_reference\\Entire_document.png",
        "test": "..\\bitmaps_test\\20260212-190032\\Entire_document.png",
        "selector": "document",
        "fileName": "Entire_document.png",
        "label": "Entire document",
        "requireSameDimensions": false,
        "misMatchThreshold": 0.1,
        "url": "./src/index.html",
        "referenceUrl": "https://mate-academy.github.io/layout_solutions",
        "expect": 0,
        "viewportLabel": "1024px",
        "diff": {
          "isSameDimensions": false,
          "dimensionDifference": {
            "width": -176,
            "height": 0
          },
          "rawMisMatchPercentage": 0.10655381944444445,
          "misMatchPercentage": "0.11",
          "analysisTime": 48
        },
        "diffImage": "..\\bitmaps_test\\20260212-190032\\failed_diff_Entire_document.png"
      },
      "status": "fail"
    },
    {
      "pair": {
        "reference": "..\\bitmaps_reference\\Entire_document.png",
        "test": "..\\bitmaps_test\\20260212-190032\\Entire_document.png",
        "selector": "document",
        "fileName": "Entire_document.png",
        "label": "Entire document",
        "requireSameDimensions": false,
        "misMatchThreshold": 0.1,
        "url": "./src/index.html",
        "referenceUrl": "https://mate-academy.github.io/layout_solutions",
        "expect": 0,
        "viewportLabel": "1200px",
        "diff": {
          "isSameDimensions": false,
          "dimensionDifference": {
            "width": -176,
            "height": 0
          },
          "rawMisMatchPercentage": 0.10655381944444445,
          "misMatchPercentage": "0.11",
          "analysisTime": 47
        },
        "diffImage": "..\\bitmaps_test\\20260212-190032\\failed_diff_Entire_document.png"
      },
      "status": "fail"
    }
  ]
});