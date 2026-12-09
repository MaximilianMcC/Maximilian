using Microsoft.Extensions.FileProviders;

class Program
{
	public static WebApplication App { get; private set; }

	public static void Main(string[] args)
	{
		// Make the app
		WebApplicationBuilder builder = WebApplication.CreateBuilder(args);
		App = builder.Build();

		// Serve everything in the public directory as is
		//? to get `./assets/public/images/test.png` you'd ask for `/images/test.png`
		App.UseStaticFiles(new StaticFileOptions()
		{
			FileProvider = new PhysicalFileProvider(Path.Combine(builder.Environment.ContentRootPath, "assets", "public")),
			RequestPath = ""
		});

		App.MapGet("/", () => "kia ora e te ao");

		// App.MapGet("/changelog", () => Mmd.ToHtml(File.ReadAllText("../assets/private/dynamic/changelog.mmd")));

		MaxApi.Init();

		App.Run();
	}
}