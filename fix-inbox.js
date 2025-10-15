const { RequestPricing, VendorInbox } = require('./src/models');

async function fixMissingInboxEntries() {
  console.log('Searching for missing inbox entries...');
  const requests = await RequestPricing.findAll();
  let createdCount = 0;

  for (const request of requests) {
    const inboxEntry = await VendorInbox.findOne({
      where: { requestId: request.id },
    });

    if (!inboxEntry) {
      await VendorInbox.create({
        vendorId: request.vendorId,
        requestId: request.id,
      });

      console.log(`Created inbox entry for request ${request.id}`);
      createdCount++;
    }
  }

  console.log(`Done. Created ${createdCount} missing inbox entries.`);
}

fixMissingInboxEntries();