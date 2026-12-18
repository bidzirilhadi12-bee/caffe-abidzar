import MenuCatalog from "@/app/menu/MenuCatalog";
import { demoProducts, normalizeProduct, type Product } from "@/lib/products";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Menu" };
export const instant = false;

export default async function MenuPage() {
  let products: Product[] = demoProducts;
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase.from("products").select("*").order("category").order("name");
      if (!error && data?.length) products = data.map(normalizeProduct);
    } catch {
      // Keep demo products available when Supabase is unreachable.
    }
  }

  return (
    <main className="inner-page menu-page">
      <header className="page-intro">
        <p className="eyebrow">MENU COFFE ABIDZAR</p>
        <h1>Temukan <em>favoritmu.</em></h1>
        <p>Pilih minuman dan sajian untuk dinikmati di kedai atau dibawa pulang.</p>
      </header>
      <MenuCatalog products={products} />
    </main>
  );
}
