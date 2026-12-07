type Roles = "ADMIN" | "USER";

const rolesPermissions: Record<Roles, string[]> = {
  ADMIN: [],
  USER: [],
};

function addPermissions(role: Roles, operation: `${string}:${string}`) {
  rolesPermissions[role].push(operation);
  return rolesPermissions;
}

const obj = addPermissions("ADMIN", "blog:write");

console.log(obj.ADMIN.at(0));
