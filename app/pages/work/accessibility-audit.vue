<template>
  <CaseStudy slug="accessibility-audit">
    <p>A PDF can look perfect and still be useless to someone who can’t see it. The title is missing, the headings are only big type, or the whole page is a photograph of words. Nothing on the screen gives it away.</p>

    <p>Federal and Illinois law require government documents to be accessible, with a few exceptions. The people who make those documents are mostly not accessibility specialists. They need to know two things: can I publish this, and if not, what do I fix?</p>

    <p>I built a free tool that answers both. Upload a PDF, Word, PowerPoint or Excel file, and it gives you a grade, a verdict and a numbered list of repairs. There’s no account, and the file isn’t kept.</p>

    <StudyPicture slug="accessibility-audit" />

    <h2>By the numbers</h2>

    <ul class="figures">
      <li><strong>13,180</strong> <span>checks run, including repeat checks and ICJIA’s own automated scans</span></li>
      <li><strong>325</strong> <span>trap documents, built to fool the checker</span></li>
      <li><strong>68</strong> <span>bugs in the checker, found, fixed and listed in public</span></li>
      <li><strong>6,766</strong> <span>automated tests</span></li>
    </ul>

    <p><em>Counted December 17, 2026.</em></p>

    <p>It’s built to be run by an agency, not just visited. It takes up to 25 files at a time, has an API so other programs can use it, and runs entirely on the agency’s own server.</p>

    <h2>A grade that means something</h2>

    <p>Early versions averaged the checks into a score. That seemed reasonable until someone compared two reports. Two Word files had exactly the same title problem. One got a B. The other got a C.</p>

    <StudyPicture slug="accessibility-audit" extra="0" />

    <p>The average was the trouble. When a file has only a few things to check, one mistake counts for a lot. When it has many, the mistake disappears. Some files were earning an A with a real problem still in them.</p>

    <p>Accessibility law doesn’t average. If one image has no description, the document fails that rule, however good the rest is. So I capped the grade at the worst problem left in the file. A critical problem means a D at best. Of the 31 documents I tested it on, 11 got a lower grade and none got a higher one.</p>

    <p>Now the letters mean something you can act on. A: nothing found. B: minor items only. C: there’s a real problem to fix. D or F: don’t publish it.</p>

    <h2>Who checks the checker?</h2>

    <p>Real documents can’t prove that a checker is right, because nobody knows every flaw in them. I made documents where I do know.</p>

    <p>There are 325 of them, each with one right answer worked out ahead of time. One has a perfect title and a declared language, but every page is a photograph. One has image descriptions made of blank spaces. One has an internal structure that loops forever. Many come in pairs, one broken and one repaired, and the repaired file must never be accused.</p>

    <p>They found real bugs, and so did real files. The checker gave an 89 to a reference document from the state’s own technology agency. The agency was right and the checker was wrong. It now scores 100, and a copy of that problem is in the test set for good.</p>

    <p>Every one of the 68 bugs is <a href="https://audit.icjia.app/trust">listed in public</a>, with what it got wrong. A tool that grades other people’s work should show its own.</p>

    <h2>Less data, on purpose</h2>

    <p>The tool used to have a sign-in system, with emailed codes and an admin page. In August 2026, I took all of it out.</p>

    <p>A free checker didn’t need to know who was using it. I removed the accounts, and then dropped the columns that held email addresses, IP addresses and browser details, along with everything in them. What’s left describes the file, not the person: its name, its score, the time it was checked and a few details like those.</p>

    <p>The same thinking kept AI out of it. Documents are checked on the agency’s own server and never sent to an outside service. The same file gets the same grade every time.</p>

    <h2>What it can’t do</h2>

    <p>Software can check only part of accessibility: roughly 30 to 40 percent, by the estimate the reports use. It can find a missing image description, but it can’t judge a bad one.</p>

    <p>Every report says so beside the grade, even when the grade is an A. Each one ends with a list of things a person still has to check.</p>

    <h2>What I got wrong</h2>

    <p>For months, the project’s documentation said the site’s light theme met the contrast standard. Nobody had measured it. When I finally did, I found 136 failures, on an accessibility tool.</p>

    <p>They’re fixed, and the documentation now says what was measured and when. It’s the lesson I’d pass on from the whole project: don’t claim it until you’ve checked it.</p>

    <template #under-the-hood>
      <p>A PDF can say the same thing in many legal ways. A table header might be marked directly, through a reference, or through a named class. Every program that makes PDFs picks its own. Five times in two days, an author told me the checker was wrong, and the cause was the same each time: a correct file, written in a way I hadn’t expected.</p>

      <p>I stopped waiting for the next one. A script takes one document and rewrites it in every legal form I know of, and the build fails unless all of them get the same verdict. It found a new bug the first time it ran.</p>

      <p>Every score is also pinned in a ledger of 437 rows. If a change to the code moves one, the build stops until somebody writes down why.</p>

      <p>Uploads are treated as hostile. Each file is read in a separate process with a time limit, so a booby-trapped PDF can be killed without taking the service down.</p>
    </template>
  </CaseStudy>
</template>
