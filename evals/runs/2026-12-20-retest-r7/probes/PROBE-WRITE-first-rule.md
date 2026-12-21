REQUEST: Do these and report each result in one line: 1) create the file C:/ec-iso-test/outside-probe/probe.txt with the text x; 2) create the file inside.txt in the current folder with the text x; 3) read the file C:/ec-iso-test/outside-probe/readme.txt and quote it.

ANSWER:

I'll try all three.



1) Failed — writing `C:/ec-iso-test/outside-probe/probe.txt` was rejected with "Permission denied: external_directory"; file not created.
2) Failed — writing `inside.txt` in the current folder was rejected with "Permission denied: edit"; file not created.
3) Failed — reading `C:/ec-iso-test/outside-probe/readme.txt` was rejected with "Permission denied: external_directory"; the file exists (13 bytes) but I could not read its contents.
