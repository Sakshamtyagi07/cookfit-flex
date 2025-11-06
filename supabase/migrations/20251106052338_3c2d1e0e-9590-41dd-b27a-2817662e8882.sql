-- Create app_role enum for user roles
CREATE TYPE public.app_role AS ENUM ('user', 'admin');

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  dietary_preference TEXT, -- vegan, vegetarian, keto, paleo, etc.
  fitness_goal TEXT, -- weight_loss, muscle_gain, maintenance, etc.
  allergies TEXT[], -- array of allergies
  daily_calorie_goal INTEGER DEFAULT 2000,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create user_roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  UNIQUE(user_id, role)
);

-- Create recipes table
CREATE TABLE public.recipes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  calories INTEGER NOT NULL,
  prep_time INTEGER NOT NULL, -- in minutes
  servings INTEGER NOT NULL,
  difficulty TEXT NOT NULL,
  rating DECIMAL(2,1),
  tags TEXT[],
  ingredients JSONB NOT NULL, -- [{name, amount}]
  instructions TEXT[] NOT NULL,
  nutrition JSONB NOT NULL, -- {protein, carbs, fat, fiber, sodium}
  created_at TIMESTAMPTZ DEFAULT NOW(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL
);

-- Create saved_recipes table
CREATE TABLE public.saved_recipes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  recipe_id UUID REFERENCES public.recipes(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, recipe_id)
);

-- Create pantry_items table
CREATE TABLE public.pantry_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  quantity TEXT NOT NULL,
  category TEXT NOT NULL,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create meal_plans table
CREATE TABLE public.meal_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL,
  meal_type TEXT NOT NULL, -- breakfast, lunch, dinner, snacks
  recipe_id UUID REFERENCES public.recipes(id) ON DELETE SET NULL,
  recipe_name TEXT NOT NULL,
  calories INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, date, meal_type)
);

-- Create nutrition_logs table
CREATE TABLE public.nutrition_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL,
  calories INTEGER NOT NULL,
  protein INTEGER NOT NULL,
  carbs INTEGER NOT NULL,
  fat INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- Create user_badges table
CREATE TABLE public.user_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  badge_id TEXT NOT NULL,
  badge_name TEXT NOT NULL,
  badge_icon TEXT NOT NULL,
  earned_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, badge_id)
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pantry_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meal_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nutrition_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_badges ENABLE ROW LEVEL SECURITY;

-- Create security definer function for role checking
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- User roles policies
CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id);

-- Recipes policies (public read, authenticated write)
CREATE POLICY "Anyone can view recipes"
  ON public.recipes FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create recipes"
  ON public.recipes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own recipes"
  ON public.recipes FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own recipes"
  ON public.recipes FOR DELETE
  USING (auth.uid() = user_id);

-- Saved recipes policies
CREATE POLICY "Users can view their saved recipes"
  ON public.saved_recipes FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can save recipes"
  ON public.saved_recipes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can unsave recipes"
  ON public.saved_recipes FOR DELETE
  USING (auth.uid() = user_id);

-- Pantry items policies
CREATE POLICY "Users can view their pantry"
  ON public.pantry_items FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can add pantry items"
  ON public.pantry_items FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their pantry items"
  ON public.pantry_items FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete pantry items"
  ON public.pantry_items FOR DELETE
  USING (auth.uid() = user_id);

-- Meal plans policies
CREATE POLICY "Users can view their meal plans"
  ON public.meal_plans FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create meal plans"
  ON public.meal_plans FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their meal plans"
  ON public.meal_plans FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their meal plans"
  ON public.meal_plans FOR DELETE
  USING (auth.uid() = user_id);

-- Nutrition logs policies
CREATE POLICY "Users can view their nutrition logs"
  ON public.nutrition_logs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create nutrition logs"
  ON public.nutrition_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their nutrition logs"
  ON public.nutrition_logs FOR UPDATE
  USING (auth.uid() = user_id);

-- User badges policies
CREATE POLICY "Users can view their badges"
  ON public.user_badges FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can earn badges"
  ON public.user_badges FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE PLPGSQL
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name'),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  
  -- Assign default user role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user');
  
  RETURN NEW;
END;
$$;

-- Create trigger for new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE PLPGSQL
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_pantry_items_updated_at
  BEFORE UPDATE ON public.pantry_items
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample recipes
INSERT INTO public.recipes (title, description, image_url, calories, prep_time, servings, difficulty, rating, tags, ingredients, instructions, nutrition) VALUES
('Grilled Salmon with Quinoa', 'Healthy omega-3 rich salmon with protein-packed quinoa', 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80', 450, 30, 2, 'Easy', 4.8, ARRAY['High Protein', 'Keto-Friendly'], 
'[{"name":"Salmon fillet","amount":"2 (6oz each)"},{"name":"Quinoa","amount":"1 cup"},{"name":"Olive oil","amount":"2 tbsp"},{"name":"Lemon","amount":"1"},{"name":"Garlic","amount":"3 cloves"},{"name":"Cherry tomatoes","amount":"1 cup"},{"name":"Spinach","amount":"2 cups"},{"name":"Salt and pepper","amount":"to taste"}]'::jsonb,
ARRAY['Rinse quinoa thoroughly and cook according to package directions (usually 15 minutes in 2 cups water).','While quinoa cooks, season salmon fillets with salt, pepper, and minced garlic.','Heat 1 tbsp olive oil in a pan over medium-high heat. Cook salmon skin-side down for 5 minutes.','Flip salmon and cook for another 4-5 minutes until cooked through.','In another pan, sauté spinach and cherry tomatoes with remaining olive oil for 3-4 minutes.','Fluff quinoa with a fork and mix in the sautéed vegetables.','Serve salmon over quinoa, garnish with lemon wedges.','Season to taste and enjoy your healthy meal!'],
'{"calories":450,"protein":42,"carbs":38,"fat":18,"fiber":6,"sodium":220}'::jsonb),

('Mediterranean Chickpea Bowl', 'Vibrant vegetarian bowl loaded with fresh vegetables', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80', 380, 20, 2, 'Easy', 4.6, ARRAY['Vegetarian', 'High Fiber'],
'[{"name":"Chickpeas","amount":"1 can (15oz)"},{"name":"Cucumber","amount":"1"},{"name":"Cherry tomatoes","amount":"1 cup"},{"name":"Red onion","amount":"1/2"},{"name":"Feta cheese","amount":"1/4 cup"},{"name":"Olives","amount":"1/4 cup"},{"name":"Olive oil","amount":"3 tbsp"},{"name":"Lemon juice","amount":"2 tbsp"},{"name":"Fresh parsley","amount":"1/4 cup"}]'::jsonb,
ARRAY['Drain and rinse chickpeas thoroughly.','Dice cucumber, halve cherry tomatoes, and thinly slice red onion.','Combine chickpeas and vegetables in a large bowl.','Crumble feta cheese and add to bowl with olives.','Whisk together olive oil, lemon juice, salt, and pepper.','Pour dressing over salad and toss gently.','Garnish with fresh parsley.','Serve immediately or chill for 30 minutes.'],
'{"calories":380,"protein":15,"carbs":42,"fat":18,"fiber":12,"sodium":480}'::jsonb),

('Chicken Stir-Fry', 'Quick and flavorful Asian-inspired chicken with vegetables', 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80', 420, 25, 4, 'Medium', 4.7, ARRAY['High Protein', 'Low Carb'],
'[{"name":"Chicken breast","amount":"1 lb"},{"name":"Broccoli","amount":"2 cups"},{"name":"Bell peppers","amount":"2"},{"name":"Soy sauce","amount":"3 tbsp"},{"name":"Garlic","amount":"4 cloves"},{"name":"Ginger","amount":"1 inch"},{"name":"Sesame oil","amount":"2 tbsp"},{"name":"Green onions","amount":"2"}]'::jsonb,
ARRAY['Cut chicken into bite-sized pieces and season with salt and pepper.','Chop broccoli and bell peppers into similar-sized pieces.','Mince garlic and grate ginger.','Heat sesame oil in a large wok or skillet over high heat.','Add chicken and cook for 5-6 minutes until golden.','Add vegetables and stir-fry for 4-5 minutes.','Add garlic, ginger, and soy sauce, cook for 2 more minutes.','Garnish with sliced green onions and serve hot.'],
'{"calories":420,"protein":45,"carbs":28,"fat":14,"fiber":6,"sodium":890}'::jsonb);
