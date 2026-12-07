import CustomerCreateForm from "@/src/components/customers/CustomerCreateForm";

export default function NewCustomerPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-5 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-6xl space-y-7">

        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Add Customer
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Create and manage your customer information.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-7 border-b border-slate-100 pb-5">
            <h2 className="text-lg font-semibold text-slate-800">
              Customer Information
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter the details below to create a new customer profile.
            </p>
          </div>

          <CustomerCreateForm />
        </div>

      </div>
    </div>
  );
}
