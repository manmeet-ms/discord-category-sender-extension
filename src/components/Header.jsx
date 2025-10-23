

export default function Header() {
  let arr= []
for (let i = 0; i < 5; i++) {
  arr.push(i);
  
}
  
    return (
<>
<section className="text-gray-400 bg-gray-900 body-font">
  <div className="container px-4 py-12 mx-auto flex flex-wrap">
    <div className="flex flex-wrap ">
     {arr.map((item,idx)=>(
   <div key={idx} className="p-1 lg:w-1/2 md:w-full">
      header-item--{item}
      </div>
 ))}
     
    </div>
  </div>
</section></>
    );
}
