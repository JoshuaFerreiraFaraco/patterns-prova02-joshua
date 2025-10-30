//Adapter
class LegacyPaymentSystem {
    makePayment(amount) {
        console.log(`Pagando R$${amount} com sistema legado.`);
    }
}
  
class ModernPaymentAPI {
    process(amountInCents) {
        console.log(`Pagamento de R$${amountInCents / 100} via API moderna.`);
    }
}
  
class PaymentProcessor extends LegacyPaymentSystem {
    constructor(system) {
        super();
        this.system = system;
    }

    makePayment(amount) {
        this.system.process(amount);
    }
}

function payOrder(processor, amount) {
    processor.makePayment(amount);
}
  

const processor = new LegacyPaymentSystem();
payOrder(processor, 100);

const paymentProcessor = new ModernPaymentAPI();
const adaptedProcessor = new PaymentProcessor(paymentProcessor);
payOrder(adaptedProcessor, 100);