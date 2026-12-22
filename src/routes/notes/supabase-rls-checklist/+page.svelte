<script lang="ts">
	import NoteLayout from '$lib/components/NoteLayout.svelte';
</script>

<NoteLayout slug="supabase-rls-checklist">
	<p>
		Supabase gives every app a public API and a public anon key. That is by design, and it is safe only when
		row-level security (RLS) decides what each request may read or change. Most Supabase data leaks come from the
		same few gaps. These are the checks I run on every app, mine included, before it goes live.
	</p>

	<h2>1. RLS is on for every table in an exposed schema</h2>
	<p>
		Any table in the <code>public</code> schema without RLS can be read and changed by anyone who has your anon key,
		which is everyone who opened your site. The Security Advisor in the Supabase dashboard lists these tables. Turn
		RLS on first, then add policies; a table with RLS on and no policies returns nothing, which is the safe default.
	</p>

	<h2>2. No policy says <code>using (true)</code> by accident</h2>
	<p>
		<code>using (true)</code> means every row, for every caller allowed by the policy’s role. It is fine for public
		content such as published posts. It is a leak on tables with emails, orders or messages.
	</p>

	<h2>3. Insert and update policies have a <code>with check</code></h2>
	<p>
		<code>using</code> decides which existing rows a user can touch. <code>with check</code> decides what the row may look
		like afterwards. Without it, a user can update their own row and set <code>user_id</code> to someone else’s, or
		insert rows that belong to another account.
	</p>

	<h2>4. Policies never trust <code>user_metadata</code></h2>
	<p>
		Users can change their own <code>user_metadata</code>. A policy that reads a role or plan from it lets anyone promote
		themselves. Keep roles in <code>app_metadata</code>, which only the server can set, or in your own table protected by
		RLS.
	</p>

	<h2>5. The service role key never reaches the browser</h2>
	<p>
		The service role key bypasses RLS completely. Search the repository and the built JavaScript for it. In Next.js, any
		environment variable that starts with <code>NEXT_PUBLIC_</code> ends up in the browser, so the service role key must
		never have that prefix.
	</p>

	<h2>6. Views do not bypass RLS</h2>
	<p>
		A view in Postgres runs with the rights of the user who created it, so by default it can skip the RLS on the tables
		underneath. Create views with <code>security_invoker = true</code>, or keep them out of exposed schemas.
	</p>

	<h2>7. Security definer functions check who is calling</h2>
	<p>
		Functions in exposed schemas can be called through the API. A <code>security definer</code> function runs with its
		owner’s rights, so it must check <code>auth.uid()</code> itself and set a fixed <code>search_path</code>. If a function
		should not be public, move it to a schema the API does not expose.
	</p>

	<h2>8. Storage buckets have their own policies</h2>
	<p>
		Files are protected by policies on <code>storage.objects</code>, not by your table policies. Check which buckets are
		public, and make sure a user can only read and upload under their own folder.
	</p>

	<h2>9. Policies are fast enough</h2>
	<p>
		Policies run on every row. Write <code>(select auth.uid())</code> instead of <code>auth.uid()</code> so Postgres
		evaluates it once per query, and index the columns your policies filter on, such as <code>user_id</code>.
	</p>

	<h2>10. Test as a stranger, not as the admin</h2>
	<p>
		Testing while logged in as yourself proves very little. Call the REST API with only the anon key, then as an ordinary
		second user, and try to read and change the first user’s rows. Anything that works and should not is a bug to fix
		before launch.
	</p>

	<p>
		If you would rather have someone else run these checks, I do this as a fixed-price
		<a href="/services/supabase-security-audit">Supabase setup check</a>, with a plain list of issues and the SQL to fix
		each one.
	</p>
</NoteLayout>
