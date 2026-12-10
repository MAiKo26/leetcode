/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Codec {
    /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */
    serialize(root) {
    const result = [];

    function preOrder(node) {
        if (!node) {
            result.push("null");
            return;
        }

        result.push(node.val);

        preOrder(node.left);
        preOrder(node.right);
    }

    preOrder(root);

    return result.join(",");
}

    /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
    deserialize(data) {
        if (!data) return null;

        const values = data.split(",").map(v =>
            v === "null" ? null : Number(v)
        );

        let index = 0;

        function build() {
            const val = values[index++];

            if (val === null) return null;

            const node = new TreeNode(val);

            node.left = build();
            node.right = build();

            return node;
        }

        return build();
    }
}
