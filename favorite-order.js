// Stored favorite IDs retain their original chronological order. New favorites
// append to that list; display them newest first, preserving all other order.
export function favoritesFirst(items,favorites,keyOf=item=>item.id){
 const rank=new Map([...favorites].map((key,index)=>[key,index]));
 return [...items].sort((a,b)=>{
  const ar=rank.get(keyOf(a)),br=rank.get(keyOf(b));
  if(ar===undefined)return br===undefined?0:1;
  return br===undefined?-1:br-ar;
 });
}
