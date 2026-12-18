<template>
  <CaseStudy slug="pulpframe">
    <p>PulpFrame is a library and a reader for comic books and old pulp magazines. You point it at the folder where your comics are, however many there are, and read them page by page, in full color, as close up as you like.</p>

    <p>It’s free. There’s no subscription, no account and no store. It runs in a browser, and your comics never leave your computer.</p>

    <StudyPicture slug="pulpframe" />

    <h2>The browser is the server</h2>

    <p>A comic collection is big, and it’s yours. I didn’t want to host anyone’s files, or to ask anyone to run a server at home.</p>

    <p>The website sends your browser the reader, and nothing else. The reader then opens your comics straight from your own disk. Unpacking the files, finding the covers and keeping the catalog all happen on your computer. Nothing is uploaded, there’s no account, and your files are never changed.</p>

    <p>It reads the formats comics come in: CBZ, CBR, CB7, PDF and plain folders of images.</p>

    <h2>A library for the whole collection</h2>

    <p>Pick the one folder that holds your comics. Everything in its subfolders comes along, however many there are. You can add more folders as separate libraries, or see every comic at once.</p>

    <p>Covers appear as PulpFrame works through the folder. A comic you’ve finished gets a check in the corner of its cover, and one you’re partway through shows a bar. A menu on each cover marks it read or takes it out of the library, with the file left where it was.</p>

    <h2>Reading up close</h2>

    <p>A comic page is dense and its lettering is small, so zoom is the main control. The mouse wheel or a pinch zooms in where the pointer is, on one page or a two-page spread. The wheel never turns the page.</p>

    <p>Manga opens right to left, and any comic can be switched.</p>

    <h2>Keep your place, privately</h2>

    <p>If you read on two computers, you want the second to know where you stopped. PulpFrame does that with no account. A sync code links your computers, and your progress is encrypted before it leaves the first one. The server stores it and can’t read it.</p>

    <p>If you’d rather not use a server at all, you can save a small progress file and load it on the other computer.</p>

    <h2>What it doesn’t do</h2>

    <p>Chrome and Edge remember your folders between visits. Firefox and Safari can’t, so there you pick the folder again each time.</p>

    <p>There are desktop apps for Windows and Linux. There’s no Mac download yet, because a Mac app has to be signed with a paid developer account. Mac users have the website, or can build the app from the source.</p>

    <p>There are no phone apps, and it doesn’t look up a comic’s details online.</p>

    <template #under-the-hood>
      <p>The catalog is a real SQLite database. It’s compiled to WebAssembly and stored in the browser’s private file system. The archive reader is libarchive, also as WebAssembly, running in a Web Worker so that a large file doesn’t freeze the page.</p>

      <p>Each comic gets a fingerprint: its size, plus a hash of its first and last 64 KB. Your place in a comic is attached to the fingerprint and not to the file’s name. Rename the file or move it to another folder, and PulpFrame still knows where you were.</p>

      <p>Pages are shown as the original images, never recompressed. A comic PDF is usually one scanned picture per page, so PulpFrame tries to lift that picture out untouched before it falls back to drawing the page.</p>

      <p>The desktop app is the same code in a Tauri shell. Two security audits have attacked the app and the sync service, and each fix came with a test that fails without it. The second audit had 39 findings: 37 were fixed, and 2 were partly accepted, with the reasons written down.</p>
    </template>
  </CaseStudy>
</template>
