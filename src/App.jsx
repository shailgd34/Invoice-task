import InvoiceForm from './components/InvoiceForm'

const App = () => {
  return (
    <main className="page-container">
      <header className="page-header">
        <h1 className="text-4xl font-bold text-center py-6 my-4">Invoice Management</h1>
         {/* <button className="btn-primary mt-4">
        Create Invoice
      </button> */}
      </header>
      <InvoiceForm />
    </main>
  )
}

export default App