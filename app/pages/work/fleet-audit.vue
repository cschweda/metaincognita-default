<template>
  <CaseStudy slug="fleet-audit">
    <p>ICJIA’s websites have collected thousands of documents over the years: meeting minutes, grant notices, annual reports. Federal and Illinois rules say those files have to be accessible, not just the web pages that link to them.</p>

    <p>Before anyone can fix them, somebody has to know what’s there. Nobody did. A file server doesn’t keep an accessibility status. It keeps a folder of files.</p>

    <p>The first request was simple: count the files, so the people who repair documents could give a price. I wrote a small tool that did that. Then I learned why a count isn’t enough.</p>

    <StudyPicture slug="fleet-audit" />

    <h2>Why a count isn’t enough</h2>

    <p>A repair vendor can’t quote from a list of file names. A PDF that someone typed is a small job. A PDF that is a scan of paper has no text in it at all, and costs much more to fix. If the vendor can’t tell which is which, the quote is the worst case for every file.</p>

    <p>So the Fleet Audit opens every file. It checks whether a PDF has real text and tags, whether a Word file has headings, and whether tables have header rows. Then it sends each document to the <NuxtLink to="/work/accessibility-audit">ICJIA Accessibility Audit</NuxtLink>, the checker I’d already built, and records the grade.</p>

    <ul class="figures">
      <li><strong>11</strong> <span>websites in the audit</span></li>
      <li><strong>6,815</strong> <span>files scanned</span></li>
      <li><strong>3,270</strong> <span>files that may need work</span></li>
      <li><strong>41,809</strong> <span>pages inside those files, by its estimate</span></li>
    </ul>

    <p><em>Counted November 4, 2026.</em></p>

    <h2>One card for each website</h2>

    <p>The results are published as a website of their own. Each of the agency’s sites gets a card with its share of the work, its score and a spreadsheet to download. The spreadsheet has one row for every file.</p>

    <StudyPicture slug="fleet-audit" extra="0" />

    <p>The spreadsheet is what people work from. For each file, it lists the pages that link to it. Staff open the file and those pages, then write one of three words beside it: archive, remediate or as-is.</p>

    <p>Nothing is deleted. Records rules don’t allow it, so archiving is as far as a file can go.</p>

    <h2>Two scores, kept apart</h2>

    <p>Every site gets two scores. One is for its documents. The other is for its web pages, tested with axe, the engine behind most accessibility checkers.</p>

    <StudyPicture slug="fleet-audit" extra="1" />

    <p>I keep them apart because they don’t move together. Adult Redeploy Illinois is a site <NuxtLink to="/work/adult-redeploy">I rebuilt in 2026</NuxtLink>. Its 307 web pages score 99 out of 100. Its documents score 69.</p>

    <StudyPicture slug="fleet-audit" extra="2" />

    <p>One blended number would have hidden the documents behind the pages.</p>

    <h2>Careful words</h2>

    <p>The report says a file “may need” work. It never says “needs.” The software describes what it found, and people decide what to do about it. The totals are labeled as an estimate for planning, not a commitment.</p>

    <p>It also leaves people out. Author names stored inside the documents don’t appear in the report.</p>

    <h2>Why it’s behind a password</h2>

    <p>You can’t visit the report. It lists every file on every site, for the auditors, remediators and lawyers who need that list. So it sits behind a password, as a precaution.</p>

    <p>The code is public. Another agency could point it at its own websites.</p>

    <h2>What it doesn’t do</h2>

    <p>It fixes nothing. It measures, and the repairs are still done by people.</p>

    <p>Its scores come from software, and software can’t find every barrier. Each site’s report says how many checks a person still has to make.</p>

    <p>Some files can’t be scored at all. Older Office files, the .doc and .xls kind, have to be saved in the current format first. A PDF over 25 MB is marked “too large,” not guessed at.</p>

    <template #under-the-hood>
      <p>The report is plain HTML, CSS and JavaScript, with no framework. A Node.js program builds it. It walks each server’s folders, writes one line of JSON for every file, and builds the pages and spreadsheets from those lines.</p>

      <p>Some of the servers are too old to run it. For those, it copies the files to another machine and scans them there. Then it rewrites the paths, so the spreadsheet still says where each file really lives.</p>

      <p>Every file gets a SHA-256 fingerprint. That’s how the same document is found on two servers.</p>

      <p>The search page runs the code that was tested, copied into the page as it is. There are 1,724 tests.</p>

      <p>It won’t publish a report it can’t stand behind. If a run comes back with no document scores, the build refuses to deploy.</p>

      <p>It began in May 2026 as a small command-line tool called filecap. It has had more than 200 releases since.</p>
    </template>
  </CaseStudy>
</template>
