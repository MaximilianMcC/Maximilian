static class MaxApi
{
	public static void Init()
	{
		Program.App.MapGet("/apis/max/v1/", () =>
		{
			DateTimeOffset birthday = new DateTimeOffset(2006, 11, 17, 0, 0, 0, TimeSpan.FromHours(13));
			DateTimeOffset now = DateTimeOffset.Now;

			var data = new
			{
				FirstName = "Maximilian",
				LastName = "McCarthy",
				Aliases = new string[]
				{
					"Max",
					"MTMB",
					"Marl"
				},

				Birthday = birthday.ToString("O"),
    			Age = (now.Year - birthday.Year) - (now.Date < birthday.Date ? 1 : 0),

				Discord = "@MTMB",
				YoutubeUrl = "https://youtube.com/@MaximilianMcC",
				GithubUrl = "https://github.com/MaximilianMcC",
				WebsiteUrl = "https://maximilian.co.nz"
			};

			return Results.Json(data);
		});
	}
}