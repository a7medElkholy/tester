export default function Card({ name, email, street, zipcode, city }) {
  return (
    <div className="max-w-sm bg-red-400 w-ful shadow-lg rounded-2xl p-6 border border-gray-200">
      <h2 className="text-xl font-semibold  text-white">{name}</h2>
      <p className="text-sm text-white">{email}</p>
      
      <div className="mt-4 space-y-1">
        <p className=" text-white">
          <span className="font-medium">Street:</span> {street}
        </p>
        <p className=" text-white">
          <span className="font-medium">Zip Code:</span> {zipcode}
        </p>
        <p className=" text-white">
          <span className="font-medium">City:</span> {city}
        </p>
      </div>
    </div>
  );
}
