# abap-documents.github.io

The start page of the organisation, served at <https://abap-documents.github.io>.

One static page, no build step:

| File | Content |
| --- | --- |
| `index.html` | The page with its styles |
| `install.js` | The installation planner, the template catalog and the trial |
| `logo.svg` | The logo, also used as the icon of the page |
| `examples/` | The pictures of the gallery |
| `previews/` | The first page of every business template |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

The project list on the page is the same as in the
[organisation profile](https://github.com/abap-documents/.github/blob/main/profile/README.md).
A change of a project or its status goes into both.

The versions on the page are not kept here: `install.js` reads
[releases.json](https://github.com/abap-documents/integration-tests/blob/main/releases.json) of integration-tests when the page is opened and lists
what it names. The installation sets in `install.js` name every library a task needs; one the manifest
does not have is left out.

To look at the page locally, open `index.html` in a browser. The links to the browser apps and the
trial start with `/` and need the published site.

The gallery uses MIT-licensed previews from [abap-documents/samples](https://github.com/abap-documents/samples/tree/4c398f34a4df160fc24e7b9b6621e19fead02cf8/docs), copyright 2026 abap-documents.
