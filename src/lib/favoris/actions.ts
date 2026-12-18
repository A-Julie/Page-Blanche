import { supabase } from '../supabase/client';

/* =====================================================
   FAVORIS (table favorites)

   Un favori = un couple (utilisateur, histoire). La base garantit :
   - qu'on ne voit et ne modifie que SES favoris (RLS) ;
   - qu'on ne peut pas mettre en favori une histoire qu'on n'a pas
     le droit de voir (âge, publication) ;
   - qu'une histoire ne peut pas être ajoutée deux fois (clé primaire).
===================================================== */

/**
 * Identifiants des histoires favorites de l'utilisateur connecté.
 * Renvoie null s'il n'est pas connecté (ou en cas d'erreur).
 */
export async function chargerFavoris(): Promise<string[] | null> {
  const { data: session } = await supabase.auth.getUser();
  if (!session.user) return null;

  const { data, error } = await supabase
    .from('favorites')
    .select('template_id')
    .returns<{ template_id: string }[]>();

  if (error) {
    console.error('Chargement des favoris impossible :', error.message);
    return null;
  }

  return data.map((ligne) => ligne.template_id);
}

export async function ajouterFavori(idHistoire: string): Promise<boolean> {
  const { data: session } = await supabase.auth.getUser();
  if (!session.user) return false;

  // ignoreDuplicates : « ajouter » une histoire déjà en favori ne
  // provoque pas d'erreur (la requête ne fait simplement rien).
  const { error } = await supabase.from('favorites').upsert(
    { profile_id: session.user.id, template_id: idHistoire },
    { onConflict: 'profile_id,template_id', ignoreDuplicates: true }
  );

  if (error) {
    console.error("Ajout du favori impossible :", error.message);
    return false;
  }

  return true;
}

export async function retirerFavori(idHistoire: string): Promise<boolean> {
  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('template_id', idHistoire);

  if (error) {
    console.error('Suppression du favori impossible :', error.message);
    return false;
  }

  return true;
}
