import CatalogDetail from "@/components/home/catalog-detail";
export const metadata={title:"Clinic profile"};
export default async function Page({params}){const {id}=await params;return <CatalogDetail key={id} id={id} kind="clinics"/>}
