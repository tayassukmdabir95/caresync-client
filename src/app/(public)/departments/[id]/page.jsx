import CatalogDetail from "@/components/home/catalog-detail";
export const metadata={title:"Department"};
export default async function Page({params}){const {id}=await params;return <CatalogDetail key={id} id={id} kind="departments"/>}
