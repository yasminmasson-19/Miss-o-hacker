if (!nome) {
    return Response.status(400).json({
        erro: "O nome deve ser preenchido"
    })
}

if (idade <= 0 || idade >= 20) {
    return Response.status(400).json({
        erro: "A idade não pode ser mneor ou igual a 0"
    })
}

if (animal == "Gato" && !vip) {
    return Response.status(400).json({
        erro: "gato precisa ser VIP"
    })
}

return Response.status(201).json({
    mensagem: "Entrada permitida"
})