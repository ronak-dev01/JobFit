# JobFit - Resume & Job Description Matcher

JobFit compares a resume with a job description and shows how well they match. It lists the skills you already have, the skills the job asks for that your resume doesn't mention, and simple tips to improve. Everything runs in the browser. There is no backend, no database and no AI service.

## Features

- Upload a PDF resume (up to 5 MB) or paste the resume text
- Paste a job description and add an optional target role
- Skills are found with a rule-based dictionary, grouped by category
- Weighted match score with a label (Strong, Good, Moderate or Low)
- Matched, missing and additional resume skills, grouped by category
- Every technology found in the job description, with a tick or cross for your resume
- "Other important keywords" for repeated words that are not in the dictionary
- Improvement suggestions based on the missing skills
- Analysis history saved in LocalStorage, with view, delete and clear all
- Dashboard with total analyses, average score, best match and last analysis
- Print or save the report as a PDF using the browser's print dialog
- Works on desktop, tablet and mobile

## Tech stack

| Technology | Used for |
|---|---|
| HTML5 | Page structure |
| CSS3 | Styling and responsive layout |
| Vanilla JavaScript | App logic and matching |
| PDF.js (CDN) | Reading text from PDF resumes |
| LocalStorage | Saving analysis history |
| Git & GitHub | Version control |
| Netlify | Deployment |

No frameworks, no build step and no backend.

## Project structure

```
JobFit/
├── index.html     all pages of the app
├── style.css      styling, mobile layout and print styles
├── script.js      matching code, LocalStorage code and page code
└── assets/
    └── logo.svg
```

## How to run

1. Download or clone the repository.
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**.

You can also open `index.html` directly in a browser. An internet connection is needed for the Inter font and PDF.js, which load from a CDN.

If you downloaded a zip, extract it first. Opening `index.html` from inside the zip will not work because the CSS and JavaScript files won't load.

## How the matching works

1. **Clean the text.** `normalizeText()` lowercases the text and removes extra punctuation, but keeps symbols that are part of tech names such as `C++`, `Node.js` and `CI/CD`.
2. **Find skills.** The `SKILLS` list in `script.js` holds each skill's name, category and aliases. The search looks for whole words and phrases only, so Java does not match JavaScript, C does not match C++ or CSS, and SQL does not match MySQL. Longer names are checked first, so React Native is not counted as React.
3. **Weight the job skills.** Skills under headings like "Requirements" or "Must have" get weight 3. Skills under "Good to have" or "Preferred" get weight 1. Everything else gets weight 2.
4. **Compare.** Job skills found in the resume are matched. The rest are missing. Resume skills the job did not ask for are listed as additional and are never counted against you.
5. **Score.**

```
Match score = (weight of matched skills / weight of all job skills) x 100
```

| Score | Label |
|---|---|
| 80 - 100% | Strong Match |
| 60 - 79% | Good Match |
| 40 - 59% | Moderate Match |
| 0 - 39% | Low Match |

If no known skills are found in the job description, no score is shown.

The score is a keyword-based compatibility score. It does not measure how suitable a candidate is or the chance of being hired.

### Adding a new skill

Add one line to the `SKILLS` array in `script.js`:

```js
{ name: "Spring Boot", category: "Backend", aliases: ["SpringBoot", "Spring-Boot"] },
```

## Privacy

- The resume is read inside your browser. Nothing is uploaded to a server.
- The PDF file and the full resume text are not saved.
- History is saved in your browser's LocalStorage. It holds the job description, the skills found, the score, the date and the resume file name.
- You can delete one analysis or clear everything from the History page.

## Limitations

- The skill dictionary does not cover every technology. Skills that are not in it will not be matched.
- Scanned or image-only PDFs cannot be read. There is no OCR. Use the paste option instead.
- Words like "Go" and "C" are only matched with a capital letter, to avoid false matches.
- The score only counts keywords. It cannot judge how well someone knows a skill.
- History is stored per browser, so it does not sync between devices.

## Testing checklist

- [ ] Resume with Java, MySQL, Git against a job needing Java, MySQL, Git, Spring Boot: Spring Boot is missing
- [ ] Resume with only JavaScript against a job needing Java: Java is missing
- [ ] Resume with only Java against a job needing JavaScript: JavaScript is missing
- [ ] Resume with NLP against a job needing Natural Language Processing: matched
- [ ] Resume with React against a job needing React Native: React Native is missing
- [ ] Uploading a non-PDF file or a file over 5 MB shows an error
- [ ] Uploading a scanned PDF shows a message and suggests pasting text
- [ ] Refreshing the page keeps the saved history
- [ ] Deleting an analysis updates the history and the dashboard immediately
- [ ] Print Analysis Report opens the print dialog with only the results

## Deployment

Drag the project folder onto Netlify's deploy page, or connect the GitHub repository. No build command is needed.