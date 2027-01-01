import moment from 'moment';
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const User = sequelize.define(
  'User',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(191),
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    created_at: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    updated_at: {
      type: DataTypes.BIGINT,
      allowNull: true,
    },
    deleted_at: {
      type: DataTypes.BIGINT,
      allowNull: true,
    },
  },
  {
    tableName: 'users',
    timestamps: false,
  },
);

export async function findUserByEmail(email) {
  return User.findOne({ where: { email, deleted_at: null } });
}

export async function findUserById(id) {
  return User.findOne({
    where: { id, deleted_at: null },
    attributes: ['id', 'name', 'email', 'created_at'],
  });
}

export async function createUser({ name, email, password }) {
  const now = moment().valueOf();

  return User.create({
    name,
    email,
    password,
    created_at: now,
    updated_at: now,
  });
}

export default User;
