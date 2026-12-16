CREATE TYPE public.profile_role AS ENUM ('admin');

CREATE TABLE public.profiles (
	id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
	first_name text,
	last_name text,
	role public.profile_role NOT NULL,
	created_at timestamptz NOT NULL DEFAULT pg_catalog.now(),
	updated_at timestamptz NOT NULL DEFAULT pg_catalog.now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.profiles FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.profiles TO authenticated;
GRANT ALL ON TABLE public.profiles TO service_role;

CREATE POLICY "Users can view their own profile"
	ON public.profiles
	FOR SELECT
	TO authenticated
	USING ((SELECT auth.uid()) = id);

CREATE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $function$
BEGIN
	NEW.updated_at = pg_catalog.now();
	RETURN NEW;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.set_updated_at() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER profiles_set_updated_at
	BEFORE UPDATE ON public.profiles
	FOR EACH ROW
	EXECUTE FUNCTION public.set_updated_at();