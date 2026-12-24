import SearchPreview from "@/components/doctors/search-preview";
export const metadata={title:"Find specialists"};
export default async function Doctors({searchParams}){
 const filters=await searchParams;
 return <SearchPreview key={JSON.stringify(filters)} filters={filters}/>;
}
