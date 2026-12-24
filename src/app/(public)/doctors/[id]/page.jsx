import ProfilePreview from "@/components/doctors/profile-preview";
export default async function Doctor({params}){const {id}=await params;return <ProfilePreview key={id} id={id}/>}
