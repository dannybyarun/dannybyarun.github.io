/* NCC Arcade — static content for the games.
   All facts follow the CSC378 (NET Centric Computing) syllabus and the
   question-bank answers already in data/answers.js + data/sure.js. */
window.ARCADE_DATA = {

  /* ---------- Units (CSC378 syllabus) ---------- */
  units: {
    1: "Language Preliminaries",
    2: "Introduction to ASP.NET",
    3: "HTTP and ASP.NET Core",
    4: "Creating ASP.NET Core MVC Applications",
    5: "Working with Database",
    6: "State Management",
    7: "Client-side Development",
    8: "Securing ASP.NET Core",
    9: "Hosting and Deployment"
  },

  /* ---------- Match Maker: term ↔ meaning pairs ---------- */
  terms: [
    { id: "clr", t: "CLR", u: 1, d: "Runtime that JIT-compiles IL and manages memory, types and exceptions." },
    { id: "roslyn", t: "Roslyn", u: 1, d: "C# compiler platform: turns source into MSIL plus metadata inside an assembly." },
    { id: "jit", t: "JIT compiler", u: 1, d: "Compiles a method's IL to native machine code the first time that method runs." },
    { id: "async", t: "async / await", u: 1, d: "Frees the request thread while I/O is pending; a continuation resumes the method." },
    { id: "middleware", t: "Middleware", u: 3, d: "Component wrapping next(): request goes inward, response climbs back out." },
    { id: "kestrel", t: "Kestrel", u: 3, d: "Cross-platform ASP.NET Core web server that listens for HTTP requests." },
    { id: "routing", t: "Routing", u: 3, d: "Matches an incoming URL to an endpoint — a controller action or handler." },
    { id: "prg", t: "Post-Redirect-Get", u: 3, d: "Redirect after POST so a refresh repeats a safe GET instead of the POST." },
    { id: "binding", t: "Model binding", u: 4, d: "Fills action parameters from route, query, form, body and headers." },
    { id: "modelstate", t: "ModelState", u: 4, d: "Collects binding and validation errors; IsValid gates the server action." },
    { id: "taghelper", t: "Tag Helper", u: 4, d: "Server-side Razor element (e.g. asp-for) generating HTML linked to the model." },
    { id: "scoped", t: "Scoped", u: 4, d: "One service instance per HTTP request, shared inside that request." },
    { id: "singleton", t: "Singleton", u: 4, d: "One service instance for the entire application lifetime." },
    { id: "transient", t: "Transient", u: 4, d: "A new service instance every time it is resolved." },
    { id: "dbcontext", t: "DbContext", u: 5, d: "EF Core database session: change tracker + DbSet properties; registered Scoped." },
    { id: "iqueryable", t: "IQueryable", u: 5, d: "Deferred LINQ query — SQL runs only when the query is enumerated or materialised." },
    { id: "reader", t: "SqlDataReader", u: 5, d: "Connected, forward-only, read-only stream of rows from a query." },
    { id: "adapter", t: "SqlDataAdapter", u: 5, d: "Disconnected bridge that fills a DataSet and reconciles updates back to the DB." },
    { id: "nonquery", t: "ExecuteNonQuery()", u: 5, d: "Runs INSERT, UPDATE or DELETE and returns the number of rows affected." },
    { id: "tempdata", t: "TempData", u: 6, d: "One-shot storage that survives exactly one redirect; cookie-backed by default." },
    { id: "session", t: "Session", u: 6, d: "Server-side data keyed by a session-id cookie; lives for the whole session." },
    { id: "cookie", t: "Cookie", u: 6, d: "~4 KB browser value sent to its domain on every request; supports HttpOnly." },
    { id: "localstorage", t: "localStorage", u: 6, d: "5–10 MB browser store read only by JavaScript; never sent automatically." },
    { id: "viewdata", t: "ViewData", u: 6, d: "Controller-to-view dictionary that lives for the current request only." },
    { id: "spa", t: "SPA", u: 7, d: "One page whose JavaScript renders views and calls JSON APIs without full reloads." },
    { id: "sqli", t: "SQL injection", u: 8, d: "Concatenated input changes the SQL syntax — quotes, OR 1=1 or stacked statements." },
    { id: "param", t: "Parameterised query", u: 8, d: "SQL text is parsed first; values bind afterwards, so input cannot become syntax." },
    { id: "encoding", t: "Output encoding", u: 8, d: "Encodes user text before HTML output so scripts render as text (Razor @)." },
    { id: "openredir", t: "Open redirect", u: 8, d: "Unvalidated returnUrl sends a victim from a trusted site to an attacker's site." },
    { id: "httponly", t: "HttpOnly", u: 8, d: "Cookie flag that hides the cookie from JavaScript, limiting XSS cookie theft." },
    { id: "claims", t: "Claims", u: 8, d: "Key/value facts about a user (e.g. role=Admin) checked by policies." },
    { id: "docker", t: "Docker container", u: 9, d: "Packages the app + dependencies but shares the host kernel; lighter than a VM." },
    { id: "ancm", t: "ANCM", u: 9, d: "IIS module that starts or forwards requests to an ASP.NET Core app." },
    { id: "kestrel-proxy", t: "Reverse proxy", u: 9, d: "Nginx/IIS sits in front of Kestrel and forwards requests to the app." },

    /* extra U1 */
    { id: "valuetype", t: "Value type", u: 1, d: "Holds its data inline (on the stack or inside an object); assignment copies the whole value." },
    { id: "reftype", t: "Reference type", u: 1, d: "Holds a reference to an object on the managed heap; assignment copies the reference, not the object." },
    { id: "override", t: "override", u: 1, d: "Replaces a base virtual or abstract member; the object's real type picks the body at run time." },
    { id: "newhide", t: "new (member hiding)", u: 1, d: "Hides an inherited member; the compiler binds it from the variable's declared type, not the object's type." },
    { id: "iface", t: "Interface", u: 1, d: "A contract of members a class must implement; one class can implement many interfaces." },
    { id: "abstract", t: "Abstract class", u: 1, d: "A partial base class that cannot be instantiated; it can hold shared state and abstract members." },
    { id: "boxing", t: "Boxing", u: 1, d: "Wrapping a value type in an object on the heap; List<T> avoids it, ArrayList does not." },

    /* extra U2 */
    { id: "netcore", t: ".NET Core / modern .NET", u: 2, d: "Cross-platform, modular, open-source runtime with side-by-side versions and CLI tooling." },
    { id: "cli", t: "Common Language Infrastructure (CLI)", u: 2, d: "The standard defining IL, metadata and the execution environment; the CLR implements it." },
    { id: "dotnetstandard", t: ".NET Standard", u: 2, d: "A common API specification that .NET implementations support, so libraries stay compatible." },
    { id: "netframework", t: ".NET Framework", u: 2, d: "The original Windows-only runtime; ASP.NET Core is its cross-platform successor." },
    { id: "webforms", t: "ASP.NET Web Forms", u: 2, d: "Event-driven server-control style with postbacks; MVC and Razor Pages replaced it in ASP.NET Core." },
    { id: "razorpages", t: "Razor Pages", u: 2, d: "Page-focused ASP.NET Core style where handlers and a .cshtml view live together — no separate controller." },

    /* extra U3 */
    { id: "http", t: "HTTP", u: 3, d: "Request/response protocol: method, URL, headers and optional body; no memory between requests." },
    { id: "stateless", t: "Stateless", u: 3, d: "Each request stands alone — the server must be told who you are every time, via cookie, id or URL." },
    { id: "endpoint", t: "Endpoint", u: 3, d: "The controller action or handler that routing selects for a matched URL." },
    { id: "shortcircuit", t: "Short-circuit", u: 3, d: "Middleware that answers and never calls next(); the rest of the pipeline does not run." },
    { id: "idempotent", t: "Idempotent GET", u: 3, d: "Repeating a GET causes no new side effect, so a refresh after a redirect is harmless." },
    { id: "s302", t: "302 Found (redirect)", u: 3, d: "Status telling the browser to issue a GET to the Location URL — the basis of Post-Redirect-Get." },

    /* extra U4 */
    { id: "controller", t: "Controller", u: 4, d: "Class whose public action methods handle requests; created per request by the DI container." },
    { id: "iactionresult", t: "IActionResult", u: 4, d: "Return type describing the response — View(), Json(), NotFound(), RedirectToAction(), Ok()." },
    { id: "attributeroute", t: "Attribute routing", u: 4, d: "Route templates placed on controllers or actions, e.g. [Route(\"api/products\")] with [HttpGet(\"{id}\")]." },
    { id: "conventionalroute", t: "Conventional routing", u: 4, d: "A template like {controller=Home}/{action=Index}/{id?} mapped once for all MVC controllers." },
    { id: "apicontroller", t: "[ApiController]", u: 4, d: "Attribute that turns on API conventions: automatic 400 on invalid ModelState and [FromBody] inference." },

    /* extra U5 */
    { id: "sqlconnection", t: "SqlConnection", u: 5, d: "ADO.NET connection to SQL Server; opened, used and closed (or returned to the pool) per unit of work." },
    { id: "sqlcommand", t: "SqlCommand", u: 5, d: "Holds SQL text or a stored procedure and its parameters, and runs ExecuteReader, ExecuteScalar or ExecuteNonQuery." },
    { id: "efcore", t: "Entity Framework Core", u: 5, d: "ORM that maps classes to tables and generates parameterised SQL from LINQ queries." },
    { id: "changetracker", t: "Change tracker", u: 5, d: "EF Core's snapshot of loaded entities; SaveChanges compares them and writes the differences." },
    { id: "nplus1", t: "N+1 problem", u: 5, d: "One query for the list plus one extra per related item; Include eager-loads the relation in a single query." },
    { id: "scalar", t: "ExecuteScalar()", u: 5, d: "Returns the first column of the first row — ideal for a single aggregate like SELECT COUNT(*)." },

    /* extra U6 */
    { id: "viewbag", t: "ViewBag", u: 6, d: "Dynamic wrapper over ViewData for controller → view data; dies with the current request." },
    { id: "tempdatapeek", t: "TempData.Peek()", u: 6, d: "Reads a TempData key without marking it for deletion, so it survives one more request." },
    { id: "sessionid", t: "Session ID cookie", u: 6, d: "Small cookie carrying only the key to server-side session data." },

    /* extra U7 */
    { id: "ajax", t: "AJAX", u: 7, d: "JavaScript fetches or posts data with fetch or jQuery and updates part of the DOM without a full reload." },
    { id: "jquery", t: "jQuery", u: 7, d: "Client-side JavaScript library for DOM selection, events and AJAX in classic MVC views." },
    { id: "unobtrusive", t: "Unobtrusive validation", u: 7, d: "data-val-* attributes emitted by tag helpers are read by jquery.validate.unobtrusive for client-side checks." },
    { id: "react", t: "React", u: 7, d: "Component-based UI library; routing and state come from other libraries. Angular is the full framework." },
    { id: "angular", t: "Angular", u: 7, d: "TypeScript single-page framework with routing, forms, HTTP client and dependency injection built in." },

    /* extra U8 */
    { id: "authn", t: "Authentication", u: 8, d: "Proves who the user is; sets HttpContext.User from a cookie or token." },
    { id: "authz", t: "Authorization", u: 8, d: "Decides what an authenticated user may do, checked against policies, roles or claims." },
    { id: "identity", t: "ASP.NET Core Identity", u: 8, d: "Membership system storing users, roles and hashed passwords; supplies SignInManager and UserManager." },
    { id: "xss", t: "XSS (cross-site scripting)", u: 8, d: "Untrusted input runs as script in the victim's browser; Razor's default output encoding is the main defence." },
    { id: "storedxss", t: "Stored XSS", u: 8, d: "The payload is saved server-side (e.g. a comment) and runs for every visitor of the page." },

    /* extra U9 */
    { id: "publish", t: "dotnet publish", u: 9, d: "Builds the app and writes the deployable publish folder (app DLL, runtimeconfig.json, deps.json, wwwroot)." },
    { id: "dockerfile", t: "Dockerfile", u: 9, d: "Recipe of steps that builds a container image: base image, copy, publish, expose port, entrypoint." },
    { id: "inprocess", t: "In-process hosting", u: 9, d: "ANCM runs the ASP.NET Core app inside the IIS worker process (w3wp)." },
    { id: "hostbundle", t: "Hosting Bundle", u: 9, d: "Windows installer that adds the ASP.NET Core runtime and ANCM to IIS." }
  ],

  /* ---------- Boss Battle: The Examiner question pool ---------- */
  boss: [
    /* U1 — Language Preliminaries */
    { u: 1, src: "ncc-15", q: "What does Roslyn compile C# source code into?", o: ["Native machine code for the current CPU", "MSIL (IL) plus metadata inside an assembly", "HTML and JavaScript", "A SQL query plan"], a: 1, why: "Roslyn emits portable IL + metadata. The CLR JIT-compiles IL to native code later, when a method is first called." },
    { u: 1, src: "ncc-15", q: "When does the JIT compiler turn a method's IL into native machine code?", o: ["Before the program is built", "At design time in the editor", "The first time the method is called on that machine", "Every single time the method is called"], a: 2, why: "JIT runs on first call and caches the native code, so later calls run directly." },
    { u: 1, q: "A base class declares public virtual void Show(); a derived class declares public override void Show(). Which body runs when called through a base-typed variable holding a derived object?", o: ["Always the base body — binding uses the declared type", "The derived body — virtual dispatch uses the object's actual type at run time", "Compiler error — you cannot call a virtual method through a base variable", "Neither — virtual methods cannot be overridden"], a: 1, why: "override takes part in run-time virtual dispatch: the object's real type picks the derived method-table entry." },
    { u: 1, q: "Which method is bound at compile time by the variable's declared type, even if the object is a derived instance?", o: ["A method hidden with new", "A method marked override", "A method marked abstract called on a derived object", "An interface method implemented by the class"], a: 0, why: "new hides the base member; the compiler picks it from the declared type. override waits for the runtime type." },
    { u: 1, src: "ncc-17", q: "What happens to the thread while an async method waits on an incomplete await?", o: ["It busy-waits until the I/O finishes", "It blocks other requests on the same thread", "It returns to the pool; a continuation resumes the method when I/O completes", "It spawns a brand-new thread for every await"], a: 2, why: "The compiler builds a state machine and returns early. During I/O no thread is held waiting; a pool thread runs the continuation later." },
    { u: 1, src: "ncc-1", q: "Which of these is an expression lambda?", o: ["public int Double(int x) { return x * 2; }", "x => x * 2", "void M() { }", "class C : IDisposable { }"], a: 1, why: "x => x * 2 is an expression lambda — an anonymous function whose expression is the return value. Statement lambdas use braces." },
    { u: 1, src: "ncc-17", q: "Why is async void only recommended for event handlers?", o: ["It runs synchronously and ignores await", "The caller cannot await it or catch its exceptions in a returned Task", "It cannot contain an await statement", "It always blocks the thread pool"], a: 1, why: "A normal async method returns Task so callers can await it and catch exceptions. async void is only for event handlers, where no caller awaits." },
    { u: 1, src: "ncc-13", q: "Which statement about a sealed class is correct?", o: ["It can be inherited but not instantiated", "It cannot be inherited — sealing stops further derivation", "It must contain only static methods", "It is the same thing as an interface"], a: 1, why: "sealed prevents a class from being used as a base class (or seals an override). It can still be instantiated." },
    { u: 1, src: "ncc-27", q: "What is the main advantage of a generic collection like List<T> over ArrayList?", o: ["It stores every item as object, which is faster", "It is type-safe and avoids casting / boxing of value types", "It can only hold strings", "It automatically saves data to the database"], a: 1, why: "Generics keep the item type in the type system — no casts at retrieval, and value-type items are not boxed into object." },
    { u: 1, src: "ncc-13", q: "Which comparison of an interface and an abstract class is right?", o: ["A class can inherit many abstract classes but only one interface", "An interface can have instance fields, an abstract class cannot", "A class can implement many interfaces but inherit only one base class", "Both can be instantiated directly with new"], a: 2, why: "C# has single class inheritance (one base class) but multiple interface implementation. Abstract classes can carry shared state; interfaces are a contract." },

    /* U2 — Introduction to ASP.NET */
    { u: 2, src: "ncc-15", q: "Which .NET implementation is cross-platform and modular, with a small runtime and CLI tooling?", o: [".NET Framework", ".NET Core / modern .NET", "ASP.NET Web Forms", "Classic ASP"], a: 1, why: ".NET Framework is Windows-only and older; .NET Core (now modern .NET) is cross-platform and modular." },
    { u: 2, src: "ncc-15", q: "What role does .NET Standard play?", o: ["It is the virtual machine that runs IL", "It is a specification of APIs that .NET implementations provide, so libraries stay compatible", "It is the C# compiler", "It is a web server for Linux"], a: 1, why: ".NET Standard is a common API contract. Implementations support it so a library targeting the standard can run on them." },
    { u: 2, src: "ncc-15", q: "Which sequence describes how a .NET program is compiled and executed?", o: ["C# → CLR JIT → assembly → Roslyn → CPU", "C# → Roslyn → assembly (IL + metadata) → CLR loads it → JIT compiles methods to native code → CPU runs it", "C# → interpreted line by line by IIS", "C# → HTML → browser JavaScript"], a: 1, why: "Roslyn compiles to IL + metadata once; the CLR loads the assembly and JIT-compiles each method to native code on first call." },
    { u: 2, src: "ncc-15", q: "What is the Common Language Infrastructure (CLI)?", o: ["A specification for the executable code format (IL, metadata) and runtime environment", "Microsoft's only C# editor", "A web server for ASP.NET Core", "A database engine"], a: 0, why: "CLI defines the rules for IL, metadata and execution; the CLR is Microsoft's implementation of that standard." },
    { u: 2, q: "Which classic ASP.NET style is event-driven with server controls and postbacks?", o: ["ASP.NET MVC", "ASP.NET Web Forms", "ASP.NET Core Minimal API", "jQuery"], a: 1, why: "Web Forms used server controls and postbacks; ASP.NET MVC replaced that with controllers, actions and views." },
    { u: 2, src: "ncc-18", q: "Which is true of ASP.NET Core compared with the old .NET Framework?", o: ["ASP.NET Core only runs on Windows", "ASP.NET Core is cross-platform, open source and does not depend on System.Web", "ASP.NET Core only supports Web Forms", "ASP.NET Core cannot run behind a web server"], a: 1, why: "ASP.NET Core is a fresh, cross-platform framework; it does not use System.Web and runs on Kestrel, optionally behind IIS or Nginx." },
    { u: 2, src: "ncc-15", q: "Through which standards body are the C# language and the CLI published?", o: ["ECMA (ECMA-334 and ECMA-335) — also adopted by ISO", "W3C, together with HTML", "The IETF, as an RFC", "Only Microsoft, never published"], a: 0, why: "C# and the CLI are standardized through ECMA (ECMA-334 and ECMA-335), which is why non-Microsoft implementations exist." },
    { u: 2, src: "ncc-15", q: "What does the command dotnet new mvc -n Shop do?", o: ["Creates a new ASP.NET Core MVC project from a template", "Compiles C# into native machine code", "Starts IIS on port 80", "Installs SQL Server Express"], a: 0, why: "dotnet new scaffolds a project from a template; build, run and publish come from other dotnet commands." },
    { u: 2, q: "Which family of web styles is built on the shared ASP.NET Core stack?", o: ["Web Forms only", "MVC, Razor Pages, Web API, Blazor, SignalR and gRPC", "Windows Forms only", "ADO.NET only"], a: 1, why: "One web chassis carries every style: MVC and Razor Pages for pages, Web API for JSON, Blazor for interactive UI, SignalR/gRPC for real-time and RPC." },
    { u: 2, src: "ncc-70", q: "A server does not have .NET installed. How can an ASP.NET Core app still run there?", o: ["It cannot — IL is executed by the browser", "Publish self-contained so the publish folder carries the runtime, or install the runtime / Hosting Bundle", "Rename the DLL to .exe", "Compile the C# to HTML"], a: 1, why: "Assemblies contain IL and need a CLR. dotnet publish can bundle the runtime (self-contained) or you install the runtime (framework-dependent)." },

    /* U3 — HTTP and ASP.NET Core */
    { u: 3, src: "ncc-71", q: "What is the key property of HTTP that forces web apps to manage state explicitly?", o: ["It encrypts every request", "It is stateless — each request is independent and carries no memory of earlier ones", "It only allows GET requests", "It stores session data in the browser"], a: 1, why: "Each HTTP request is separate. Anything remembered (login, cart) must travel via cookies/session id/URL or live in a server store keyed by them." },
    { u: 3, src: "ncc-18", q: "What does await next() inside ASP.NET Core middleware do?", o: ["It permanently ends the request", "It passes the request to the next middleware; when that finishes, control returns to the current middleware on the way back", "It restarts the pipeline from the top", "It returns a 500 error"], a: 1, why: "Middleware wraps what is registered after it. Calling next() goes inward; after it completes, the response climbs back through the same middleware in reverse." },
    { u: 3, src: "ncc-71", q: "A middleware serves a static CSS file and does not call next(). What happens?", o: ["The request short-circuits — routing, auth and the controller never run", "The controller still runs to double-check", "The pipeline throws an exception", "The browser has to retry"], a: 0, why: "Not calling next() ends the pipeline for that request. Serving an existing file, an auth challenge or a redirect are common short-circuits." },
    { u: 3, src: "ncc-18", q: "Why must UseAuthentication() run before UseAuthorization()?", o: ["Authorization decides from HttpContext.User, which authentication populates", "Authorization encrypts the request for authentication", "They cannot run in the same pipeline", "Authentication only runs for static files"], a: 0, why: "If the order is swapped, User is still anonymous when Authorization checks it — even signed-in users get challenged." },
    { u: 3, q: "A user is authenticated but does not have permission for an action. Which HTTP status code fits?", o: ["401 Unauthorized", "403 Forbidden", "404 Not Found", "302 Found"], a: 1, why: "401 means authentication is missing or invalid; 403 means the server knows who you are but you are not allowed." },
    { u: 3, src: "ncc-25", q: "What is Kestrel?", o: ["A database server", "The cross-platform web server built into ASP.NET Core that listens for HTTP", "An IIS-only module for Windows", "A JavaScript bundler"], a: 1, why: "Kestrel hosts the app and feeds requests into the middleware pipeline. Behind IIS/Nginx it runs as the application server; IIS/Nginx acts as reverse proxy." },
    { u: 3, src: "ncc-14", q: "Why does a POST action usually redirect after a successful save?", o: ["To hide a server error", "So the browser's last request becomes an idempotent GET; refresh or back will not resubmit POST and create duplicate rows", "Because views cannot be rendered after POST", "To clear cookies automatically"], a: 1, why: "Post-Redirect-Get: a 302 sends the browser to a GET URL. Repeating a GET is harmless; repeating the POST could insert duplicates." },
    { u: 3, q: "What is the HTTP request line format?", o: ["GET /orders HTTP/1.1", "HTTP/1.1 GET /orders", "/orders GET 200", "GET HTTP/1.1 /orders"], a: 0, why: "A request line is method + request target + HTTP version, e.g. GET /orders HTTP/1.1." },

    /* U4 — Creating ASP.NET Core MVC applications */
    { u: 4, src: "ncc-14", q: "What type do MVC controller actions commonly return?", o: ["IActionResult (or Task<IActionResult>)", "void only", "HttpResponse only", "List<object> only"], a: 0, why: "An action returns an action result such as View(), Json(), RedirectToAction(), NotFound() or Ok(data); the result writes the response." },
    { u: 4, src: "ncc-14", q: "Which result should an API action return to send HTTP 200 with JSON data?", o: ["View(model)", "Ok(model)", "RedirectToAction(\"Index\")", "File(...)"], a: 1, why: "Ok(object) returns 200 with a JSON-serialised body; view rendering is for HTML." },
    { u: 4, src: "ncc-19", q: "Which of these is NOT a source model binding reads from?", o: ["Route values", "Query string", "Form fields and JSON body", "The browser's CSS stylesheet"], a: 3, why: "Binders use route values, query string, form, body, headers, files and DI services — not CSS. Failures go to ModelState." },
    { u: 4, src: "ncc-19", q: "ModelState.IsValid is false inside an action. What should the MVC action do?", o: ["Ignore it and save anyway", "Return the view with the bound model so validation errors are shown", "Delete the model", "Return 500"], a: 1, why: "The server re-checks validation. Invalid model → redisplay the view with errors (or [ApiController] automatically returns 400)." },
    { u: 4, src: "ncc-19", q: "Which validation attribute requires a non-empty value?", o: ["[Range]", "[Required]", "[EmailAddress]", "[StringLength]"], a: 1, why: "[Required] rejects null/empty; other attributes check ranges, formats or lengths." },
    { u: 4, src: "ncc-35", q: "Which DI lifetime gives one instance per HTTP request?", o: ["Singleton", "Scoped", "Transient", "Static"], a: 1, why: "Scoped = one per request scope, shared by all components in that request, disposed at request end. DbContext is Scoped by default." },
    { u: 4, src: "ncc-35", q: "A Singleton service takes a Scoped service in its constructor. What is the problem?", o: ["None — every request gets a new scoped one", "The Singleton keeps ONE captured scoped instance for the whole app; it may be disposed and reused across requests (captive dependency)", "The container creates a new Singleton per request instead", "Scoped services cannot be injected into any class"], a: 1, why: "Captive dependency: the captured object outlives its scope, becomes effectively singleton, and is disposed after request 1 while still referenced." },
    { u: 4, src: "ncc-47", q: "Where are application services registered for dependency injection in modern ASP.NET Core?", o: ["In Program.cs via builder.Services.Add...", "In the HTML layout only", "In a CSS file", "In browser localStorage"], a: 0, why: "Program.cs builds the service collection; the container resolves constructor dependencies for controllers and other services." },
    { u: 4, src: "ncc-49", q: "What is the job of a Tag Helper such as asp-for=\"Name\" on an input element?", o: ["It runs SQL against the database", "It generates HTML attributes (name, id, validation attributes) linked to the model property", "It manages session state", "It starts Kestrel"], a: 1, why: "Tag Helpers look like HTML and run on the server, producing clean HTML bound to model metadata — e.g. validation attributes from data annotations." },
    { u: 4, src: "ncc-76", q: "Which is an example of attribute routing in ASP.NET Core?", o: ["app.UseRouting()", "[HttpGet(\"{id}\")] on an action", "@Model.Name in Razor", "services.AddScoped<T>()"], a: 1, why: "Attribute routing places route templates directly on controllers/actions, e.g. [Route(\"api/products\")] + [HttpGet(\"{id}\")]." },

    /* U5 — Working with Database */
    { u: 5, src: "ncc-20", q: "Which ADO.NET object streams rows forward-only and read-only while the connection stays open?", o: ["SqlDataAdapter", "SqlDataReader", "DataSet", "SqlCommandBuilder"], a: 1, why: "SqlDataReader is the connected reader: Read() advances one row at a time; quick and low memory." },
    { u: 5, src: "ncc-44", q: "Which ADO.NET object fills a DataSet and later reconciles changed rows back to the database?", o: ["SqlDataReader", "SqlDataAdapter", "SqlConnection", "SqlParameter"], a: 1, why: "SqlDataAdapter bridges database and DataSet: Fill() pulls rows in, Update() sends INSERT/UPDATE/DELETE back." },
    { u: 5, src: "ncc-20", q: "Which SqlCommand method runs INSERT/UPDATE/DELETE and returns the number of rows affected?", o: ["ExecuteReader()", "ExecuteScalar()", "ExecuteNonQuery()", "ExecuteXmlReader() only"], a: 2, why: "ExecuteNonQuery for DML/DDL returns the affected row count; ExecuteReader for SELECT row streams; ExecuteScalar for a single value." },
    { u: 5, src: "ncc-20", q: "What does ExecuteScalar() return?", o: ["A full DataSet", "The first column of the first row of the result", "A forward-only reader", "The number of open connections"], a: 1, why: "Best for a single aggregate like SELECT COUNT(*); returns DBNull/null if there are no rows." },
    { u: 5, src: "ncc-29", q: "When does an EF Core LINQ query actually send SQL to the database?", o: ["As soon as .Where(...) is written", "When the query is enumerated (ToList, FirstOrDefault, foreach)", "When DbContext is constructed", "Only when SaveChanges runs"], a: 1, why: "IQueryable is a deferred expression tree. Enumeration/materialisation triggers translation to parameterised SQL." },
    { u: 5, q: "You loop over 20 posts and access post.Author.Name with lazy loading on. How many queries run in total (including the initial posts query)?", o: ["1 — EF automatically joins when needed", "20", "21 — one for posts + one per post author (N+1)", "2 — one per table"], a: 2, why: "That's the N+1 problem: one query for the list plus one more for each navigation access. Use Include(p => p.Author) to eager-load in one JOIN, or project only needed fields." },
    { u: 5, src: "ncc-29", q: "Which EF Core call brings the related Author in the same query, avoiding N+1?", o: [".AsNoTracking()", ".Include(p => p.Author)", ".EnsureCreated()", ".FirstOrDefault()"], a: 1, why: "Include adds the navigation to the query (eager load / JOIN). AsNoTracking skips change tracking for read-only data; it does not load relations." },
    { u: 5, src: "ncc-29", q: "What does await db.SaveChangesAsync() do?", o: ["Re-runs all SELECT queries", "Persists all tracked INSERT/UPDATE/DELETE changes to the database in one transaction", "Drops and recreates the database", "Encodes HTML output"], a: 1, why: "The change tracker compares tracked entities against snapshots; SaveChanges generates and executes DML together in a transaction." },
    { u: 5, src: "ncc-20", q: "Which statement best compares connected and disconnected ADO.NET?", o: ["DataReader keeps the connection open while reading; DataAdapter fills a DataSet and closes the connection so you can edit offline", "DataReader works offline and DataAdapter needs a live connection forever", "Both are ORMs", "DataAdapter only reads forward-only rows"], a: 0, why: "Connected = DataReader streaming from a live connection. Disconnected = DataAdapter/DataSet copy, edit in memory, Update() later (often with SqlCommandBuilder)." },
    { u: 5, src: "ncc-78", q: "Why does a parameterised query block the payload ' OR '1'='1' -- ?", o: ["The parameter removes all quotes from the input automatically", "The database parses the fixed SQL text with a placeholder first; the value is bound afterwards as data and never parsed as syntax", "Parameters encrypt the query", "The ORM runs the query in JavaScript"], a: 1, why: "Parsing and planning use fixed text with @name. The value travels separately and binds as a literal value, so the payload matches no real username." },
    { u: 5, src: "ncc-3", q: "Which is a benefit of EF Core over hand-written ADO.NET for a typical CRUD app?", o: ["It removes the need for a database entirely", "It maps classes to tables, writes parameterised SQL, tracks changes and saves them in a transaction — less boilerplate", "It guarantees no SQL injection even with FromSqlRaw string concatenation", "It only works with SQL Server"], a: 1, why: "ORMs increase productivity: LINQ queries, change tracking, parameterisation. You still must avoid raw concatenated SQL." },

    /* U6 — State Management */
    { u: 6, src: "ncc-21", q: "Which mechanism carries a flash message across exactly one redirect and is removed once read?", o: ["ViewData", "ViewBag", "TempData", "Session"], a: 2, why: "TempData survives one redirect then is deleted on read. ASP.NET Core's default provider stores it in a cookie (CookieTempDataProvider)." },
    { u: 6, src: "ncc-21", q: "Where does ASP.NET Core's default TempData provider keep the value between requests?", o: ["In server memory only", "In a cookie", "In a SQL table automatically", "In the URL fragment"], a: 1, why: "CookieTempDataProvider serialises TempData into a cookie readable on the next request; the provider deletes it when read." },
    { u: 6, src: "ncc-21", q: "How do ViewData and ViewBag differ?", o: ["ViewData is a dictionary (ViewData[\"Title\"]); ViewBag is a dynamic wrapper over the same per-request data", "ViewBag survives redirects, ViewData does not", "ViewData is stored on the client in localStorage", "ViewBag is server-wide state"], a: 0, why: "Both are set by the controller for the current request's view only; ViewBag uses dynamic properties. Neither survives a redirect." },
    { u: 6, src: "ncc-77", q: "Where is Session data stored, and what does the cookie hold?", o: ["All data in the cookie", "Data on the server; the cookie only holds a random session id", "In localStorage; the cookie holds the password", "In ViewData; the cookie holds the TempData message"], a: 1, why: "Session keeps values in a server-side store (in-memory default; distributed cache for web farms) keyed by the session-id cookie." },
    { u: 6, src: "ncc-32", q: "Which client-side storage is NOT automatically sent to the server with every HTTP request?", o: ["Cookie", "localStorage", "Query string parameter", "Hidden form field"], a: 1, why: "localStorage stays in the browser and is only available to JavaScript (~5–10 MB). Cookies (~4 KB) are sent to the domain on every request; query strings and hidden fields travel with their request." },
    { u: 6, src: "ncc-21", q: "What does TempData.Peek(\"msg\") do compared with TempData[\"msg\"]?", o: ["Deletes the key immediately", "Reads the key without marking it for deletion, so it survives to the next request", "Stores the value in Session", "Encodes the value as HTML"], a: 1, why: "An indexer read marks TempData for deletion after the request; Peek reads it and keeps it for one more request; Keep() also keeps keys." },
    { u: 6, src: "ncc-58", q: "What does marking an auth cookie HttpOnly prevent?", o: ["SQL injection", "JavaScript on the page from reading the cookie value", "The cookie from being sent over HTTPS", "CSRF and all XSS"], a: 1, why: "HttpOnly hides the cookie from document.cookie, limiting XSS cookie theft. It does not stop XSS itself; use Secure + SameSite too." },
    { u: 6, src: "ncc-40", q: "Why does a shopping cart require a state mechanism on top of stateless HTTP?", o: ["HTTP remembers each user by default", "Each request is independent, so the cart must be stored server-side keyed by session/cookie or carried client-side", "Browsers cannot store data", "GET requests can only return HTML"], a: 1, why: "HTTP has no memory between requests. Session (server store + id cookie) or client-side storage/round-trip lets the cart survive pages." },
    { u: 6, src: "ncc-58", q: "Which statement about cookies is true?", o: ["Each cookie can be megabytes in size", "About 4 KB per cookie; sent to the matching domain with requests; supports attributes like HttpOnly and Secure", "They are never automatically sent", "They are only readable by JavaScript"], a: 1, why: "Cookies are small key/value pairs sent per request. Client JS can read them unless HttpOnly; Secure restricts them to HTTPS." },

    /* U7 — Client-side Development */
    { u: 7, src: "ncc-12", q: "What is a Single Page Application (SPA)?", o: ["A site with only one static paragraph", "A browser app where JavaScript renders views in one page and exchanges JSON with APIs instead of full page reloads", "A server that renders one view per URL with Razor", "A SQL database with one table"], a: 1, why: "SPAs update the view client-side and call backend APIs; ASP.NET Core usually serves JSON APIs and static assets." },
    { u: 7, src: "ncc-23", q: "What is the main job of the ASP.NET Core backend in a SPA?", o: ["Rendering full HTML pages for every click", "Serving static frontend files and JSON API endpoints while the frontend renders the UI", "Storing JavaScript code in a database", "Compiling C# in the browser"], a: 1, why: "Angular/React run in the browser; the backend exposes REST/JSON APIs and serves the app assets." },
    { u: 7, src: "ncc-23", q: "Which comparison of Angular and React is accurate?", o: ["Angular is a full framework (routing, forms, HTTP, DI) with TypeScript; React is a UI library that relies on the ecosystem for routing/state", "React is a complete framework; Angular is only a CSS library", "Both run only on the server and write C#", "Neither works with ASP.NET Core"], a: 0, why: "Angular includes much of the stack; React focuses on components/UI and uses libraries for routing/state. Both talk to ASP.NET Core via JSON APIs." },
    { u: 7, src: "ncc-19", q: "Why must the server re-validate a form even if client-side validation passed?", o: ["Client-side validation is slow", "A user can bypass JavaScript and send a raw HTTP request; server-side validation (ModelState) is the real gate", "Server validation is only for styling errors", "It is not needed if the browser is modern"], a: 1, why: "Client-side validation is a UX convenience. An attacker or curl can post anything, so the server checks data annotations via ModelState.IsValid." },
    { u: 7, src: "ncc-33", q: "What makes ASP.NET Core's unobtrusive jQuery validation work?", o: ["Inline JavaScript written into every input", "data-val-* attributes on inputs plus jquery.validate.unobtrusive reading them", "A SQL trigger", "Kestrel blocks invalid input automatically"], a: 1, why: "Tag helpers render data-val attributes from data annotations; the unobtrusive adapter reads them and runs jquery.validate on the client (included via _ValidationScriptsPartial)." },
    { u: 7, q: "How is AJAX typically used in an ASP.NET Core MVC page?", o: ["JavaScript fetches or posts data to an endpoint with fetch/jQuery AJAX and updates part of the DOM without a full reload", "It compiles C# to run in the browser", "It makes the server stateless", "It disables validation"], a: 0, why: "AJAX/SPA calls return JSON (Ok(data)) and JavaScript updates the page, giving partial updates without reloading everything." },
    { u: 7, q: "What does jQuery's $.ajax({ url, type: 'POST', data, success }) do?", o: ["Compiles the page to IL", "Sends an asynchronous HTTP request and runs the callback with the response", "Validates the model on the server before the POST", "Writes to the session store"], a: 1, why: "AJAX sends a request out of band; the success callback receives the response and updates the DOM without reloading the page." },
    { u: 7, src: "ncc-33", q: "Which data-val-* attributes does unobtrusive validation look for on an input?", o: ["data-val-required and data-val-length / data-val-range", "data-sql and data-table", "data-theme and data-unit", "data-session and data-cookie"], a: 0, why: "Tag helpers render data-val-* rules from data annotations; jquery.validate.unobtrusive reads them and builds the client-side rules." },
    { u: 7, src: "ncc-23", q: "In a React or Angular SPA backed by ASP.NET Core, what does the backend usually return?", o: ["A full Razor HTML page for every click", "JSON responses from API endpoints, plus the static frontend files", "C# source files for the browser to compile", "SQL connection strings"], a: 1, why: "The SPA renders views in the browser and exchanges JSON with API controllers; the server mainly serves the app shell and API data." },
    { u: 7, src: "ncc-19", q: "A form passes browser validation but still fails on the server. Why is that possible?", o: ["The server cannot read POST requests", "Browser checks can be bypassed with a raw HTTP request or DevTools, so ModelState re-validates on the server", "jQuery blocks all POST requests", "Kestrel strips form fields"], a: 1, why: "Client-side validation is UX only. The server repeats the data-annotation checks with ModelState.IsValid — the real gate." },

    /* U8 — Securing ASP.NET Core */
    { u: 8, src: "ncc-45", q: "Which vulnerability can lead to database data theft, login bypass, or even DROP TABLE?", o: ["Cross-site scripting (XSS)", "SQL injection", "Open redirect", "Broken link"], a: 1, why: "Concatenating input into SQL lets quotes/semicolons change the query — bypassing WHERE, UNIONing data or stacking destructive statements." },
    { u: 8, src: "ncc-9", q: "How does a Razor view writing @Model.Comment block XSS by default?", o: ["No encoding — Razor writes raw HTML", "HTML output encoding: < and > are encoded so a <script> appears as text", "Parameterised SQL", "Kestrel encrypts the HTML"], a: 1, why: "Razor's @ expression HTML-encodes by default. Never use Html.Raw on untrusted input — it bypasses encoding." },
    { u: 8, src: "ncc-45", q: "Which payload is a classic SQL injection login bypass?", o: ["<script>alert(1)</script>", "' OR '1'='1' --", "https://evil.com/phish", "../../etc/passwd"], a: 1, why: "The quote closes the string; OR '1'='1' makes WHERE always true; -- comments out the password check, so the first user (often admin) is returned." },
    { u: 8, src: "ncc-58", q: "What kind of XSS is saved in the database (e.g. a comment) and runs for every visitor of the page?", o: ["Reflected XSS", "Stored (persistent) XSS", "DOM-based XSS", "Open redirect"], a: 1, why: "Stored XSS persists server-side and serves the payload to all viewers. Reflected bounces off the URL; DOM XSS is written by client-side JavaScript." },
    { u: 8, src: "ncc-37", q: "Which change fixes an open redirect in return Redirect(returnUrl)?", o: ["Check Url.IsLocalUrl(returnUrl) (or use LocalRedirect) before redirecting", "HTML-encode returnUrl before redirecting", "Add HttpOnly to the auth cookie", "Parameterise returnUrl"], a: 0, why: "Only local paths should be accepted. Url.IsLocalUrl rejects https://evil.com and protocol-relative //evil.com; encoding does not validate URLs." },
    { u: 8, src: "ncc-37", q: "Why is returnUrl.StartsWith(\"/\") a weak open-redirect check?", o: ["It is not weak — it always works", "Protocol-relative URLs like //evil.com/phish also start with / and send the browser to evil.com", "It is slow", "It only checks HTTPS"], a: 1, why: "//evil.com is a network-path reference the browser resolves to evil.com. Use Url.IsLocalUrl or LocalRedirect instead of hand-rolled prefix checks." },
    { u: 8, src: "ncc-9", q: "What is cross-site scripting (XSS) at its core?", o: ["Input becomes SQL syntax parsed by the database", "Untrusted input is rendered as HTML/JavaScript and executed in the victim's browser with the site's origin", "The server opens a port", "A cookie is sent over HTTP"], a: 1, why: "XSS turns data into executable markup/script in the browser. Defence: output encoding (Razor @), avoid Html.Raw, CSP, HttpOnly cookies, validation." },
    { u: 8, src: "ncc-72", q: "What is an open redirect attack?", o: ["The attacker changes the database schema", "An unvalidated redirect destination (returnUrl) sends a user from a trusted site to an attacker-controlled look-alike", "A browser blocks all redirects", "A session cookie stolen via JavaScript"], a: 1, why: "Victims trust the link because it starts on the real domain; after login a tampered returnUrl redirects them to evil.com/phish. Validate destination with Url.IsLocalUrl." },
    { u: 8, src: "ncc-58", q: "What is the difference between authentication and authorization?", o: ["Authentication decides permissions; authorization checks identity", "Authentication verifies who you are; authorization decides what you are allowed to do", "They are the same thing", "Authorization runs before routing only"], a: 1, why: "Authentication proves identity (cookie/token → HttpContext.User). Authorization checks policies/roles against that user (e.g. [Authorize(Roles=\"Admin\")])." },
    { u: 8, src: "ncc-60", q: "What is a claim in ASP.NET Core Identity?", o: ["A CSS class on a form", "A key/value statement about a user (e.g. role=Admin or department=IT) carried in the identity", "A database table that stores passwords in plain text", "A cookie flag"], a: 1, why: "At sign-in the identity is built from claims. Policies combine claim requirements; roles are implemented using role claims." },

    /* U9 — Hosting and Deployment */
    { u: 9, src: "ncc-70", q: "Which command publishes an ASP.NET Core app ready to copy to a server?", o: ["dotnet new mvc", "dotnet publish -c Release", "dotnet test", "dotnet restore"], a: 1, why: "dotnet publish builds and writes a publish folder (app DLL, deps.json, runtimeconfig.json, wwwroot). dotnet run is for development." },
    { u: 9, src: "ncc-25", q: "What is the role of the ASP.NET Core Module (ANCM) in IIS hosting?", o: ["It compiles C# to IL", "It is an IIS module that starts or forwards requests to the ASP.NET Core app as a reverse proxy (in-process or out-of-process)", "It stores session state", "It generates Razor views"], a: 1, why: "ANCM sits in IIS: out-of-process it forwards to a separate Kestrel process; in-process it hosts the app inside the IIS worker process (w3wp)." },
    { u: 9, src: "ncc-11", q: "What is the key difference between a virtual machine and a Docker container?", o: ["A VM shares the host OS kernel; a container includes its own full OS", "Containers share the host OS kernel and are lighter; VMs each include a full guest OS on a hypervisor", "Docker containers cannot run web apps", "VMs are always faster and smaller"], a: 1, why: "Containers package the app + dependencies and share the host kernel, so they start fast and use fewer resources; VMs virtualise hardware and run a complete OS." },
    { u: 9, src: "ncc-72", q: "What does a Dockerfile describe?", o: ["The SQL schema of the app", "A recipe of steps to build a container image (base image, copy files, publish, expose port, entrypoint)", "The Angular components", "The IIS connection string only"], a: 1, why: "docker build reads the Dockerfile to produce an image; docker run starts a container from that image." },
    { u: 9, q: "Which hosting model runs the ASP.NET Core app in the same process as IIS?", o: ["In-process hosting", "Out-of-process hosting behind Kestrel", "Self-hosted only", "Docker Compose"], a: 0, why: "In-process hosts the app inside w3wp via ANCM. Out-of-process runs a separate dotnet/Kestrel process and IIS proxies to it." },
    { u: 9, src: "ncc-18", q: "In a Linux production setup, what is Nginx's usual role in front of Kestrel?", o: ["It replaces the .NET runtime", "Reverse proxy: receives internet HTTP(S) and forwards requests to Kestrel on localhost, setting forwarding headers", "It stores the database", "It compiles Razor views"], a: 1, why: "Nginx terminates TLS/load-balances and forwards to Kestrel; UseForwardedHeaders keeps scheme and client IP correct." },
    { u: 9, src: "ncc-30", q: "What must be installed on a Windows server before IIS can host an ASP.NET Core app?", o: [".NET Framework 4.8 only", "The ASP.NET Core Hosting Bundle (runtime + ASP.NET Core Module for IIS)", "Node.js", "jQuery"], a: 1, why: "The Hosting Bundle installs the ASP.NET Core runtime and the ASP.NET Core Module for IIS; then restart IIS." }
  ],

  /* ---------- Sequence Sprint decks ---------- */
  seq: [
    {
      id: "compile",
      title: "C# → native code",
      sub: "How one method gets compiled twice",
      why: "Roslyn compiles IL + metadata once; the CLR JIT-compiles each method to native code on first call and caches it. That is why .NET ships portable assemblies, not CPU-specific binaries.",
      steps: [
        { t: "Write C# source code", d: "Human-readable C# lives in .cs files." },
        { t: "Roslyn compiles to IL + metadata", d: "Portable MSIL and metadata are stored inside an assembly (.dll/.exe). Not native code yet." },
        { t: "CLR loads the assembly", d: "At run time the runtime loads the assembly and resolves types." },
        { t: "JIT compiles a method on first call", d: "That method's IL is translated to native machine code for this machine and cached." },
        { t: "CPU executes native code", d: "Later calls reuse the cached native code — no recompile." }
      ]
    },
    {
      id: "request",
      title: "A request through MVC",
      sub: "From Kestrel to the rendered response",
      why: "Routing chooses the endpoint before the controller exists; DI creates the controller; model binding and validation fill the parameters; the action returns an IActionResult which writes the response.",
      steps: [
        { t: "Kestrel receives the HTTP request", d: "The web server accepts the connection and builds the request." },
        { t: "Routing matches URL to an endpoint", d: "Selects controller + action from route templates and stores the endpoint." },
        { t: "Container creates controller, injects dependencies", d: "Constructor injection resolves services inside the request scope." },
        { t: "Model binding fills action parameters", d: "Route, query, form, body and headers are bound; failures go to ModelState." },
        { t: "Action runs and returns IActionResult", d: "Validation is checked, work is done, then a result object (View, Json, Redirect…) is returned." },
        { t: "Action result writes the response", d: "Razor renders HTML or JSON is serialised; the response climbs back out through middleware." }
      ]
    },
    {
      id: "ef",
      title: "EF Core reads then writes",
      sub: "Deferred query → tracked change → SaveChanges",
      why: "IQueryable only describes a query. SQL runs on enumeration, rows become tracked entities, and SaveChangesAsync writes every tracked change together in one transaction.",
      steps: [
        { t: "LINQ builds an IQueryable expression tree", d: "Where/Select/OrderBy only describe the query — no SQL yet." },
        { t: "Enumeration triggers the query", d: "ToListAsync, FirstOrDefaultAsync or foreach asks for results." },
        { t: "EF translates to parameterised SQL", d: "The expression tree becomes SQL with parameters." },
        { t: "Database executes and returns rows", d: "The provider sends the command and streams the results back." },
        { t: "EF materialises and tracks entities", d: "Rows become C# objects; the change tracker records their snapshots." },
        { t: "Edit a tracked entity", d: "A property change is detected against the snapshot (state becomes Modified)." },
        { t: "SaveChangesAsync writes UPDATE", d: "All tracked changes are saved together in a transaction." }
      ]
    },
    {
      id: "prg",
      title: "Post-Redirect-Get + TempData",
      sub: "One flash message that survives exactly one redirect",
      why: "The 302 makes the browser issue a safe GET; TempData rides in a cookie across that single redirect, is read once, and the response deletes the cookie.",
      steps: [
        { t: "POST /Orders/Create submits the form", d: "The browser sends the form fields in the request body." },
        { t: "Action saves order and sets TempData", d: "TempData[\"msg\"] = \"Order saved\" queues a one-shot message." },
        { t: "RedirectToAction returns 302 with TempData cookie", d: "Browser receives Location: /Orders/Index; TempData rides in a cookie." },
        { t: "Browser sends GET /Orders/Index with cookies", d: "A safe GET replaces the POST as the last request." },
        { t: "Index reads TempData once and renders message", d: "The message appears in the HTML this one time." },
        { t: "Response deletes the TempData cookie", d: "Refresh sends GET again without TempData — the message is gone." }
      ]
    },
    {
      id: "adapter",
      title: "ADO.NET the disconnected way",
      sub: "DataAdapter + DataSet edit offline, then Update",
      why: "Fill opens the connection, copies rows into a DataSet and closes it; edits mark RowState = Modified; SqlCommandBuilder generates the UPDATE; adapter.Update sends changes back.",
      steps: [
        { t: "Create SqlConnection + SqlDataAdapter", d: "The adapter carries the SELECT command and connection info." },
        { t: "DataAdapter.Fill(DataSet)", d: "Opens the connection, fills the in-memory tables and closes it again." },
        { t: "Edit rows offline", d: "No live connection; each edited row's RowState becomes Modified." },
        { t: "SqlCommandBuilder generates UPDATE", d: "Reads the SELECT to build INSERT/UPDATE/DELETE commands (table needs a primary key)." },
        { t: "DataAdapter.Update(DataSet)", d: "Sends the changed rows back to the database." }
      ]
    },
    {
      id: "deploy",
      title: "Publish to IIS with ANCM",
      sub: "From dotnet publish to a live request",
      why: "dotnet publish writes a deployable folder; the Hosting Bundle installs the runtime + ASP.NET Core Module; IIS points a site at the folder and ANCM either hosts the app in-process or proxies to Kestrel.",
      steps: [
        { t: "dotnet publish -c Release", d: "Builds and writes the publish folder (app DLL, deps.json, runtimeconfig.json, wwwroot)." },
        { t: "Copy publish folder to the server", d: "xcopy/zip/CI copy — this folder is the deployable app." },
        { t: "Install ASP.NET Core Hosting Bundle", d: "Adds the runtime and ASP.NET Core Module (ANCM) to IIS." },
        { t: "Create IIS site / app pool at the folder", d: "IIS now knows where the app lives and which pool runs it." },
        { t: "ANCM starts app / forwards requests", d: "In-process runs inside the IIS worker process; out-of-process proxies to a separate Kestrel process." }
      ]
    }
  ]
};
