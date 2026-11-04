# AI Resume Analyzer & JD-Based Resume Builder

A beginner-friendly Python project that analyzes how well a resume
matches a job description using Natural Language Processing (NLP). It
uses TF-IDF vectorization and cosine similarity to estimate text
similarity and highlight missing or weak keywords.

## Project Overview

The project provides a resume analysis workflow with two main areas:

1.  **Resume Match Analyzer** -- compares resume content with a job
    description and calculates a match percentage using TF-IDF and
    cosine similarity.
2.  **Keyword Analysis** -- identifies keywords that may be missing or
    weak in the resume compared with the job description.

The repository also includes a Streamlit application and a Jupyter
Notebook for exploring the matching approach.

## Features

-   Compare resume text with a job description.
-   Calculate a similarity-based match score using TF-IDF and cosine
    similarity.
-   Identify potentially missing or weak keywords.
-   Use a Streamlit interface for the application.
-   Explore the matching logic in a Jupyter Notebook.

> Note: The match score is a text-similarity estimate. It is not a
> guarantee of ATS performance or hiring shortlisting.

## Technologies Used

-   Python
-   Natural Language Processing (NLP)
-   TF-IDF
-   Cosine Similarity
-   Streamlit
-   Jupyter Notebook

## Repository Structure

``` text
AI-Resume-Analyzer-JD-Based-Resume-Builder/
├── output_screenshot/       # Project screenshots
├── README.md                # Project documentation
├── job_description.txt      # Sample job description input
├── requirements.txt         # Python dependencies
├── resume.txt               # Sample resume input
├── resume_matcher.ipynb     # Notebook for resume matching
└── streamlit_app.py         # Streamlit application
```

## Getting Started

### 1. Clone the repository

``` bash
git clone https://github.com/ritikesh11-design/AI-Resume-Analyzer-JD-Based-Resume-Builder.git
cd AI-Resume-Analyzer-JD-Based-Resume-Builder
```

### 2. Create and activate a virtual environment (recommended)

**Windows**

``` bash
python -m venv .venv
.venv\Scripts\activate
```

**macOS / Linux**

``` bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies

``` bash
pip install -r requirements.txt
```

### 4. Run the Streamlit application

``` bash
streamlit run streamlit_app.py
```

If the application does not start, check that Python and the
dependencies in `requirements.txt` are installed.

## How It Works

1.  The resume text and job description are supplied as text inputs.
2.  TF-IDF converts the text into numerical feature vectors.
3.  Cosine similarity compares the vectors and produces a similarity
    score.
4.  Keyword comparison helps point out terms that may be missing or
    underrepresented.

## Sample Input Files

-   `resume.txt` -- sample resume text.
-   `job_description.txt` -- sample job description text.

Replace the sample content with your own text when testing the
application, if the app's input workflow supports it.

## Screenshots

See the `output_screenshot/` folder for available project screenshots.

## My Contribution

This project is part of my Python and NLP learning portfolio. Add a
clear description here of the parts you personally implemented, such as
the text-processing logic, similarity calculation, keyword comparison,
Streamlit interface, testing, or documentation. Keep only the
contributions you actually completed.

## Team / Acknowledgements

If this was completed collaboratively, add each team member's name and
their actual contribution here. Give credit to everyone who contributed.

## Future Improvements

-   Add more robust resume parsing for PDF and DOCX files.
-   Improve keyword extraction and categorization.
-   Add tests for text processing and similarity calculations.
-   Improve input validation and error handling.
-   Add clear explanations alongside the match score.

## Author

**Ritikesh Raj**\
GitHub: [ritikesh11-design](https://github.com/ritikesh11-design)\
Project: [AI Resume Analyzer & JD-Based Resume
Builder](https://github.com/ritikesh11-design/AI-Resume-Analyzer-JD-Based-Resume-Builder)

------------------------------------------------------------------------

If you use or build on this project, please verify the implementation
and update this documentation to match the current code.
