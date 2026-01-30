const path = require('path');
const { BaseDB } = require('@amanat-qa/utils-backend');
require('dotenv').config({ path: path.join(__dirname, '../../../', '.env.test'), override: true });
const Client = require('./models/clientClients');

class ClientDB extends BaseDB {
  constructor() {
    super(process.env.DB_CLIENT_DATABASE);
    this.Client = Client(this.sequelize);
  }

  async resetClientVerification(client, mapping) {
    await this.Client.update(
      client,
      {
        fields: Object.keys(mapping),
        where: { iin: client.iin },
      },
    );
  }
}

module.exports = new ClientDB();
