// app/layoutpage/page.tsx


export default function LayoutPage() {


  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-6">Welcome to the Home</h1>
        <p className="mb-8 text-gray-600">You are logged in as user ID: </p>
      </div>
    </div>
  );
}
