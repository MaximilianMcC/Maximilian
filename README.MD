# Maximilian (asp.net)
This is my personal website, which is now made with ASP.NET instead of Express. This is because I love C#.

## MMD Files
This uses a special custom file format, named MMD (marl markdown)
- **Dates & Times:** `!!T<day><3 letter month><year>@<12 hour>:<minute>:[am/pm][+/-]<gmt offset>`
	- The time, same as the GMT offset, is optional. The default offset is 12
	- Starts with a `!!T`, then ends on a space/new line/whatever
	- `17nov2006`
	- `26dec2027@4:00am`
	- `26dec2027@8:00pm-16`
- **Three lines:** `---`
	- These mark a section