# My first ukulele

An interactive beginner ukulele lesson: tune by ear, learn four chords (C, Am, F, G7), practice strumming and play along with three songs.

It's one plain HTML page plus a folder of sounds, with nothing to install or build.

## Run it on your computer

Opening `index.html` directly won't load the sounds. Start a small web server in this folder instead:

    python -m http.server 8000

Then visit http://localhost:8000

## Credit

The sounds are nylon-string guitar recordings from [tonejs-instruments](https://github.com/Makefully-Studios/tonejs-instruments) by N. Brosowsky, licensed [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). They were retuned and trimmed for this page.
