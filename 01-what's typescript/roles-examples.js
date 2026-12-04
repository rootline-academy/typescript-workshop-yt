const rolesPermissions = {
  ADMIN: [],
  USER: [],
};

function addPermissions(role, operation) {
  rolesPermissions[role].push(operation);
  return rolesPermissions;
}

const obj = addPermissions("ADNIM", "blog:write");

console.log(obj.ADNIM[0]);
