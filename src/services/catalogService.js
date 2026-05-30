import { supabase } from "../lib/supabaseClient";

const tableName = "animals";
const bucketName = "animal-photos";

const toProduct = (row) => ({
  id: row.id,
  name: row.name,
  species: row.species,
  category: row.category,
  morph: row.morph,
  size: row.size,
  sex: row.sex,
  feed: row.feed,
  temperament: row.temperament,
  condition: row.condition,
  origin: row.origin,
  guarantee: row.guarantee,
  image: row.image,
  price: row.price,
  status: row.status,
  badge: row.badge,
  note: row.note
});

const toRow = (product) => ({
  name: product.name,
  species: product.species,
  category: product.category,
  morph: product.morph,
  size: product.size,
  sex: product.sex,
  feed: product.feed,
  temperament: product.temperament,
  condition: product.condition,
  origin: product.origin,
  guarantee: product.guarantee,
  image: product.image,
  price: Number(product.price) || 0,
  status: product.status,
  badge: product.badge,
  note: product.note
});

export async function fetchProducts() {
  const { data, error } = await supabase
    .from(tableName)
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data.map(toProduct);
}

export async function createProduct(product) {
  const { data, error } = await supabase
    .from(tableName)
    .insert(toRow(product))
    .select()
    .single();

  if (error) throw error;
  return toProduct(data);
}

export async function updateProduct(id, product) {
  const { data, error } = await supabase
    .from(tableName)
    .update(toRow(product))
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return toProduct(data);
}

export async function deleteProduct(id) {
  const { error } = await supabase.from(tableName).delete().eq("id", id);
  if (error) throw error;
}

export async function uploadAnimalPhoto(file) {
  const extension = file.name.split(".").pop() || "jpg";
  const safeName = file.name
    .replace(/\.[^/.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const filePath = `${Date.now()}-${safeName}.${extension}`;

  const { error } = await supabase.storage
    .from(bucketName)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false
    });

  if (error) throw error;

  const { data } = supabase.storage.from(bucketName).getPublicUrl(filePath);
  return data.publicUrl;
}
